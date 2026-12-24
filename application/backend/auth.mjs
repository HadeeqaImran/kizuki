import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto'
import { closeSync, mkdirSync, openSync } from 'node:fs'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { promisify } from 'node:util'

export const sessionSeconds = 7 * 24 * 60 * 60

const deriveKey = promisify(scrypt)
const hashPassword = (password, salt) =>
  deriveKey(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 })
const hashToken = token => createHash('sha256').update(token).digest()

export function openAuthStore(dbPath) {
  if (dbPath !== ':memory:') {
    mkdirSync(dirname(dbPath), { recursive: true, mode: 0o700 })
    // Set private permissions at creation, including when using a custom directory.
    closeSync(openSync(dbPath, 'a', 0o600))
  }
  const db = new DatabaseSync(dbPath)
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      salt BLOB NOT NULL,
      password_hash BLOB NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash BLOB PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires_at);
  `)

  const insertUser = db.prepare(`
    INSERT INTO users (id, name, email, salt, password_hash)
    VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING
  `)
  const findUser = db.prepare('SELECT id, name, salt, password_hash FROM users WHERE email = ?')
  const insertSession = db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
  const deleteSession = db.prepare('DELETE FROM sessions WHERE token_hash = ?')
  const deleteExpired = db.prepare('DELETE FROM sessions WHERE expires_at <= ?')
  const findSession = db.prepare(`
    SELECT id, name, email FROM users JOIN sessions ON users.id = sessions.user_id
    WHERE token_hash = ? AND expires_at > ?
  `)

  function logout(token) {
    if (token) deleteSession.run(hashToken(token))
  }

  // Keep expensive password hashing outside the transaction and rotate any existing cookie.
  function startSession(user, previousToken, credentials) {
    const token = randomBytes(32).toString('base64url')
    const now = Date.now()
    db.exec('BEGIN IMMEDIATE')
    try {
      if (credentials) {
        const result = insertUser.run(user.id, user.name, user.email, credentials.salt, credentials.hash)
        if (!result.changes) {
          db.exec('ROLLBACK')
          return null
        }
      }
      logout(previousToken)
      deleteExpired.run(now)
      insertSession.run(hashToken(token), user.id, now + sessionSeconds * 1000)
      db.exec('COMMIT')
      return { user, token }
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
  }

  return {
    async signup(name, email, password, previousToken) {
      const salt = randomBytes(16)
      const hash = await hashPassword(password, salt)
      return startSession({ id: randomUUID(), name, email }, previousToken, { salt, hash })
    },
    async login(email, password, previousToken) {
      const row = findUser.get(email)
      // Do the same password derivation even for an unknown account.
      const hash = await hashPassword(password, row?.salt ?? randomBytes(16))
      if (!row || !timingSafeEqual(hash, row.password_hash)) return null
      return startSession({ id: row.id, email, name: row.name }, previousToken)
    },
    session(token) {
      return token ? findSession.get(hashToken(token), Date.now()) ?? null : null
    },
    logout,
    close: () => db.close(),
  }
}
