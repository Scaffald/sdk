import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { Scaffald } from '../client.js'
import { server } from './mocks/server'

const BASE = 'https://api.scaffald.com'

describe('Payments transactions', () => {
  let client: Scaffald
  const seen: URL[] = []

  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
    client = new Scaffald({ apiKey: 'test_key', baseUrl: BASE })
  })
  afterEach(() => {
    server.resetHandlers()
    seen.length = 0
  })
  afterAll(() => server.close())

  const record = (body: unknown) => ({ request }: { request: Request }) => {
    seen.push(new URL(request.url))
    return HttpResponse.json(body)
  }

  it('listTransactions() sends search with the other filters (Scaffald/SaaS#1303)', async () => {
    server.use(http.get(`${BASE}/v1/payments/transactions`, record({ items: [], totalCount: 0 })))
    await client.payments.listTransactions({ status: 'succeeded', search: 'Acme Roofing' })
    expect(seen[0].searchParams.get('status')).toBe('succeeded')
    expect(seen[0].searchParams.get('search')).toBe('Acme Roofing')
  })

  it('listTransactions() leaves search off when it is empty', async () => {
    server.use(http.get(`${BASE}/v1/payments/transactions`, record({ items: [], totalCount: 0 })))
    await client.payments.listTransactions({ search: '' })
    expect(seen[0].searchParams.has('search')).toBe(false)
  })

  it('exportTransactions() sends the same search, so an export matches the list', async () => {
    server.use(http.get(`${BASE}/v1/payments/transactions/export`, record({ format: 'csv', data: '' })))
    await client.payments.exportTransactions({ format: 'csv', search: 'pi_123' })
    expect(seen[0].searchParams.get('search')).toBe('pi_123')
    expect(seen[0].searchParams.get('format')).toBe('csv')
  })
})
