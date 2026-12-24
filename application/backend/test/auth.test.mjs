import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { createServer } from '../server.mjs'

const account = { name: '  みき  ', email: '  Miki@Example.com  ', password: ' preserve my spaces ' }

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'kizuki-auth-'))
  let server
  async function start() {
    server = createServer({ dbPath: join(dir, 'test.sqlite') })
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
  }
  async function stop() {
    if (server?.listening) await new Promise(resolve => server.close(resolve))
  }
  t.after(async () => {
    await stop()
    await rm(dir, { recursive: true, force: true })
  })
  await start()

  async function auth(action, { body, cookie, headers, status = 200 } = {}) {
    const host = `127.0.0.1:${server.address().port}`
    const origin = `${headers?.['x-forwarded-proto'] ?? 'http'}://${host}`
    const response = await fetch(`http://${host}/api/auth/${action}`, {
      method: body ? 'POST' : 'GET',
      headers: { 'content-type': 'application/json', origin, ...(cookie && { cookie }), ...headers },
      body: JSON.stringify(body),
    })
    const json = await response.json()
    assert.equal(response.status, status, `${action}: ${JSON.stringify(json)}`)
    const setCookie = response.headers.get('set-cookie')
    return { json, setCookie, cookie: setCookie?.split(';', 1)[0] }
  }
  async function restart() {
    await stop()
    await start()
  }
  return { auth, restart }
}

test('signup persists a session and logout revokes it across restarts', async t => {
  const { auth, restart } = await fixture(t)
  const { json, cookie, setCookie } = await auth('signup', { body: account, status: 201 })
  assert.ok(json.user.id)
  assert.deepEqual(json, { user: { id: json.user.id, name: 'みき', email: 'miki@example.com' } })
  assert.match(setCookie, /^kizuki_session=[^;]+;/)
  assert.match(setCookie, /;\s*HttpOnly\b/i)
  assert.match(setCookie, /;\s*Path=\/(?:;|$)/i)
  assert.match(setCookie, /;\s*SameSite=Lax\b/i)
  assert.match(setCookie, /;\s*Max-Age=[1-9]\d*/i)
  await restart()
  assert.deepEqual((await auth('session', { cookie })).json, json)
  assert.deepEqual((await auth('session')).json, { user: null })

  const logout = await auth('logout', { cookie, body: {} })
  assert.deepEqual(logout.json, { user: null })
  assert.match(logout.setCookie, /;\s*Max-Age=0\b/i)
  await restart()
  assert.deepEqual((await auth('session', { cookie })).json, { user: null })

  const headers = { 'x-forwarded-proto': 'https' }
  const login = await auth('login', {
    body: { email: 'MIKI@example.com', password: account.password },
    headers,
  })
  assert.deepEqual(login.json, json)
  assert.match(login.setCookie, /;\s*Secure\b/i)
  assert.notEqual(login.cookie, cookie)
  assert.deepEqual((await auth('session', { cookie: login.cookie, headers })).json, json)
})

test('sessions are isolated and a foreign origin cannot log a user out', async t => {
  const { auth } = await fixture(t)
  const first = await auth('signup', { body: account, status: 201 })
  const second = await auth('signup', {
    body: { name: 'A', email: 'other@example.com', password: 'x'.repeat(15) }, status: 201,
  })
  assert.notEqual(first.json.user.id, second.json.user.id)
  const rejected = await auth('logout', {
    cookie: first.cookie, body: {}, headers: { origin: 'https://other.example' }, status: 403,
  })
  assert.equal(rejected.json.error, 'INVALID_ORIGIN')
  assert.deepEqual((await auth('session', { cookie: first.cookie })).json, first.json)
  await auth('logout', { cookie: first.cookie, body: {} })
  assert.deepEqual((await auth('session', { cookie: second.cookie })).json, second.json)
})

test('duplicate addresses are normalized and invalid logins return the same error', async t => {
  const { auth } = await fixture(t)
  await auth('signup', { body: account, status: 201 })
  const email = 'miki@example.com'
  const duplicate = await auth('signup', { body: { ...account, email }, status: 409 })
  assert.equal(duplicate.json.error, 'EMAIL_IN_USE')
  for (const body of [
    { email, password: '' },
    { email, password: account.password.trim() },
    { email: 'missing@example.com', password: account.password },
  ]) {
    const result = await auth('login', { body, status: 401 })
    assert.deepEqual(result.json, { error: 'INVALID_CREDENTIALS' })
    assert.equal(result.cookie, undefined)
  }
})

test('signup validates trimmed fields and counts password characters by code point', async t => {
  const { auth } = await fixture(t)
  for (const [field, value, error] of [
    ['name', '   ', 'INVALID_NAME'],
    ['name', 'あ'.repeat(41), 'INVALID_NAME'],
    ['email', 'invalid', 'INVALID_EMAIL'],
    ['email', 'x'.repeat(244) + '@example.com', 'INVALID_EMAIL'],
    ['password', '🌱'.repeat(14), 'INVALID_PASSWORD'],
    ['password', 'a'.repeat(129), 'INVALID_PASSWORD'],
  ]) {
    const result = await auth('signup', { body: { ...account, [field]: value }, status: 400 })
    assert.equal(result.json.error, error)
  }
  await auth('signup', {
    body: { ...account, name: 'あ'.repeat(40), password: '🌱'.repeat(128) }, status: 201,
  })
})
