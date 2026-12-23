import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { Scaffald } from '../client.js'
import { server } from './mocks/server'

const BASE = 'https://api.scaffald.com'
const CHECK = `${BASE}/v1/background-checks/bc_1`
const ORG_CHECK = `${BASE}/v1/organizations/org_1/background-checks/bc_1`

describe('Background check authorization (Scaffald/SaaS#1377)', () => {
  let client: Scaffald

  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
    client = new Scaffald({ apiKey: 'test_key', baseUrl: BASE })
  })
  afterEach(() => server.resetHandlers())
  afterAll(() => server.close())

  it('reads, signs and declines a request, returning the body as sent', async () => {
    const sent: unknown[] = []
    const record = (state: string) => async ({ request }: { request: Request }) => {
      sent.push(await request.json())
      return HttpResponse.json({ id: 'bc_1', state })
    }
    server.use(
      http.get(`${CHECK}/authorization`, () => HttpResponse.json({ id: 'bc_1', state: 'open' })),
      http.post(`${CHECK}/authorize`, record('signed')),
      http.post(`${CHECK}/decline`, record('declined'))
    )
    const { backgroundChecks } = client
    expect((await backgroundChecks.getAuthorization('bc_1')).state).toBe('open')
    const signature = { signature: 'Ada Worker', content_hash: 'abc', states: ['CA' as const], report_copy: true }
    expect((await backgroundChecks.authorize('bc_1', signature)).state).toBe('signed')
    expect((await backgroundChecks.decline('bc_1', { report: true })).state).toBe('declined')
    expect(sent).toEqual([signature, { report: true }])
  })

  it('reads the certification, reminds and cancels for an organization', async () => {
    server.use(
      http.get(`${BASE}/v1/background-checks/certification`, () =>
        HttpResponse.json({ version: 'v1', body: 'I certify', approved: true })
      ),
      http.post(`${ORG_CHECK}/remind`, () => HttpResponse.json({ id: 'bc_1', status: 'invited' })),
      http.post(`${ORG_CHECK}/cancel`, () => HttpResponse.json({ id: 'bc_1', status: 'cancelled' }))
    )
    const { backgroundChecks } = client
    expect((await backgroundChecks.getCertification()).version).toBe('v1')
    expect((await backgroundChecks.organizationRemind('org_1', 'bc_1')).status).toBe('invited')
    expect((await backgroundChecks.organizationCancel('org_1', 'bc_1')).status).toBe('cancelled')
  })
})
