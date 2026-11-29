import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { Scaffald } from '../client.js'
import { server } from './mocks/server'

const BASE = 'https://api.scaffald.com'

describe('Newsletter', () => {
  let client: Scaffald
  const seen: Array<{ method: string; path: string; body: unknown }> = []

  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
    client = new Scaffald({ apiKey: 'test_key', baseUrl: BASE })
  })
  afterEach(() => {
    server.resetHandlers()
    seen.length = 0
  })
  afterAll(() => server.close())

  const record =
    (status = 200, body: unknown = {}) =>
    async ({ request }: { request: Request }) => {
      const url = new URL(request.url)
      seen.push({
        method: request.method,
        path: url.pathname,
        body: request.method === 'GET' ? null : await request.json(),
      })
      return HttpResponse.json(body, { status })
    }

  it('subscribe() posts the email and source and returns the bare status', async () => {
    server.use(http.post(`${BASE}/v1/newsletter/subscribe`, record(200, { status: 'pending' })))
    expect(
      await client.newsletter.subscribe({ email: 'a@example.test', source: 'footer' })
    ).toEqual({
      status: 'pending',
    })
    expect(seen[0]).toEqual({
      method: 'POST',
      path: '/v1/newsletter/subscribe',
      body: { email: 'a@example.test', source: 'footer' },
    })
  })

  it('subscribe() with no params subscribes the signed-in caller', async () => {
    server.use(http.post(`${BASE}/v1/newsletter/subscribe`, record(200, { status: 'subscribed' })))
    expect((await client.newsletter.subscribe()).status).toBe('subscribed')
    expect(seen[0].body).toEqual({})
  })

  it('confirm() posts the token', async () => {
    server.use(http.post(`${BASE}/v1/newsletter/confirm`, record(200, { status: 'confirmed' })))
    const token = 'a'.repeat(64)
    expect(await client.newsletter.confirm(token)).toEqual({ status: 'confirmed' })
    expect(seen[0]).toEqual({ method: 'POST', path: '/v1/newsletter/confirm', body: { token } })
  })

  it('getPreference() and setPreference() read and write the toggle', async () => {
    const pref = { subscribed: false, blocked: false, deliverable: true }
    server.use(http.get(`${BASE}/v1/newsletter/preference`, record(200, pref)))
    expect(await client.newsletter.getPreference()).toEqual(pref)
    expect(seen[0]).toEqual({ method: 'GET', path: '/v1/newsletter/preference', body: null })

    server.resetHandlers()
    seen.length = 0
    server.use(
      http.put(`${BASE}/v1/newsletter/preference`, record(200, { ...pref, subscribed: true }))
    )
    expect((await client.newsletter.setPreference({ subscribed: true })).subscribed).toBe(true)
    expect(seen).toEqual([
      { method: 'PUT', path: '/v1/newsletter/preference', body: { subscribed: true } },
    ])
  })
})
