import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { Scaffald } from '../client.js'
import { server } from './mocks/server'

const BASE = 'https://api.scaffald.com'

describe('Background checks admin summary', () => {
  let client: Scaffald

  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
    client = new Scaffald({ apiKey: 'test_key', baseUrl: BASE })
  })
  afterEach(() => server.resetHandlers())
  afterAll(() => server.close())

  it('adminChecksSummary() unwraps the admin envelope (Scaffald/SaaS#1310)', async () => {
    const summary = {
      openCount: 412,
      overSlaCount: 37,
      dueTodayCount: 5,
      medianDaysOpen: 2.5,
      asOf: '2026-11-30T12:00:00.000Z',
    }
    server.use(
      http.get(`${BASE}/v1/background-checks/admin/checks/summary`, () => HttpResponse.json({ data: summary }))
    )
    await expect(client.backgroundChecks.adminChecksSummary()).resolves.toEqual(summary)
  })
})
