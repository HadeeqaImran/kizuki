import { createServer as createHttpServer } from 'node:http'
import { isIP } from 'node:net'
import { fileURLToPath } from 'node:url'
import { openAuthStore, sessionSeconds } from './auth.mjs'

const defaultDb = fileURLToPath(new URL('./data/kizuki.sqlite', import.meta.url))
const maxBodyBytes = 8192
const routes = new Map([
  ['/api/auth/session', 'GET'],
  ['/api/auth/logout', 'POST'],
  ['/api/auth/signup', 'POST'],
  ['/api/auth/login', 'POST'],
])

class RequestError extends Error {
  constructor(status, code) {
    super(code)
    this.status = status
  }
}

function send(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  res.end(JSON.stringify(payload))
}

function checkOrigin(req, https) {
  const { origin, host, 'sec-fetch-site': site } = req.headers
  const expected = `${https ? 'https' : 'http'}://${host}`
  if ((origin !== undefined && origin !== expected) || (site && site !== 'same-origin' && site !== 'none')) {
    throw new RequestError(403, 'INVALID_ORIGIN')
  }
}

function setCookie(res, token, https) {
  res.setHeader('Set-Cookie',
    `kizuki_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${token ? sessionSeconds : 0}${https ? '; Secure' : ''}`)
}

async function readBody(req, allowEmpty) {
  const type = req.headers['content-type']?.split(';', 1)[0].trim().toLowerCase()
  if (allowEmpty && !req.headers['transfer-encoding'] && !Number(req.headers['content-length'])) return {}
  if (type !== 'application/json') throw new RequestError(415, 'UNSUPPORTED_MEDIA_TYPE')
  if (Number(req.headers['content-length']) > maxBodyBytes) throw new RequestError(413, 'BODY_TOO_LARGE')

  const chunks = []
  let size = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > maxBodyBytes) throw new RequestError(413, 'BODY_TOO_LARGE')
    chunks.push(chunk)
  }
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))
    const body = JSON.parse(text)
    if (body && typeof body === 'object' && !Array.isArray(body)) return body
  } catch {
    // Invalid UTF-8 and malformed JSON are both invalid request bodies.
  }
  throw new RequestError(400, 'INVALID_JSON')
}

function validate(body, signup) {
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const { password } = body
  const length = typeof password === 'string' && password.isWellFormed() ? [...password].length : 0
  const validEmail = email.length <= 254 && email.isWellFormed() &&
    /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email) && !/\p{Cc}/u.test(email)
  if (!signup) {
    if (!validEmail || !length || length > 128) throw new RequestError(401, 'INVALID_CREDENTIALS')
  } else {
    if (!name || !name.isWellFormed() || [...name].length > 40 || /\p{Cc}/u.test(name)) {
      throw new RequestError(400, 'INVALID_NAME')
    }
    if (!validEmail) throw new RequestError(400, 'INVALID_EMAIL')
    if (length < 15 || length > 128) throw new RequestError(400, 'INVALID_PASSWORD')
  }
  return { name, email, password }
}

export function createServer({ dbPath = process.env.KIZUKI_DB_PATH || defaultDb } = {}) {
  const auth = openAuthStore(dbPath)
  const attempts = new Map()
  let resetAt = 0
  let pendingHashes = 0

  async function handle(req, res) {
    const path = req.url.split('?', 1)[0]
    const method = routes.get(path)
    if (!method) throw new RequestError(404, 'NOT_FOUND')
    if (req.method !== method) {
      res.setHeader('Allow', method)
      throw new RequestError(405, 'METHOD_NOT_ALLOWED')
    }
    const token = req.headers.cookie?.match(/(?:^|;\s*)kizuki_session=([\w-]{43})(?:;|$)/)?.[1]
    if (method === 'GET') return send(res, 200, { user: auth.session(token) })

    // The API listens on loopback behind a same-origin proxy that preserves Host.
    const https = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https'
    checkOrigin(req, https)
    const logout = path === '/api/auth/logout'
    const body = await readBody(req, logout)
    if (logout) {
      auth.logout(token)
      setCookie(res, '', https)
      return send(res, 200, { user: null })
    }

    const now = Date.now()
    if (now >= resetAt) {
      attempts.clear()
      resetAt = now + 60_000
    }
    // Vite appends the connected client after any preexisting forwarded addresses.
    const client = req.headers['x-forwarded-for']?.split(',').at(-1).trim()
    const ip = req.socket.remoteAddress === '127.0.0.1' && isIP(client) ? client : req.socket.remoteAddress
    const count = attempts.get(ip) ?? 0
    if (count >= 20 || pendingHashes >= 4) {
      res.setHeader('Retry-After', count >= 20 ? Math.ceil((resetAt - now) / 1000) : 1)
      throw new RequestError(429, 'RATE_LIMITED')
    }
    attempts.set(ip, count + 1)

    const signup = path === '/api/auth/signup'
    const { name, email, password } = validate(body, signup)
    pendingHashes++
    try {
      const result = signup
        ? await auth.signup(name, email, password, token)
        : await auth.login(email, password, token)
      if (!result) {
        if (signup) throw new RequestError(409, 'EMAIL_IN_USE')
        throw new RequestError(401, 'INVALID_CREDENTIALS')
      }
      setCookie(res, result.token, https)
      send(res, signup ? 201 : 200, { user: result.user })
    } finally {
      pendingHashes--
    }
  }

  const server = createHttpServer({ requestTimeout: 15_000 }, (req, res) => {
    handle(req, res).catch(error => {
      if (!req.complete) {
        res.setHeader('Connection', 'close')
        req.resume()
      }
      if (error instanceof RequestError) return send(res, error.status, { error: error.message })
      console.error('Authentication request failed', error.code ?? error.name)
      send(res, 500, { error: 'INTERNAL_ERROR' })
    })
  })
  server.once('close', auth.close)
  return server
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = createServer()
  server.listen(Number(process.env.PORT || 3001), '127.0.0.1', () => {
    console.log(`Kizuki API listening on http://127.0.0.1:${server.address().port}`)
  })
}
