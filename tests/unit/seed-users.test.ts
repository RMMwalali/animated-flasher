import { afterEach, describe, expect, it, vi } from 'vitest'

/** The brand defaults are read when the module is imported, so each case imports it afresh. */
async function usersWith(env: Record<string, string>) {
  vi.resetModules()
  vi.stubEnv('SEED_ADMIN_EMAIL', '')
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v)
  return import('@/lib/seed/users')
}

afterEach(() => vi.unstubAllEnvs())

describe('seed logins', () => {
  it('keeps the original installation\'s addresses', async () => {
    const U = await usersWith({ NEXT_PUBLIC_BRAND_NAME: '' })
    expect(U.seedEmails()).toEqual({ admin: 'admin@ngina.local', sales: 'sales@ngina.local', editor: 'editor@ngina.local' })
  })

  it('never names Ngina for another brand, even without a short name', async () => {
    const U = await usersWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi Coast Safaris' })
    const e = U.seedEmails()
    expect(e).toEqual({ admin: 'admin@kaskazi.local', sales: 'sales@kaskazi.local', editor: 'editor@kaskazi.local' })
    expect(JSON.stringify(e)).not.toMatch(/ngina/i)
  })

  it('uses the short name and a showcase gets the same treatment', async () => {
    const U = await usersWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi Coast Safaris', NEXT_PUBLIC_BRAND_SHORT_NAME: 'Kaskazi Coast', NEXT_PUBLIC_SHOWCASE: 'true' })
    expect(U.seedEmails().sales).toBe('sales@kaskazi-coast.local')
  })

  it('falls back to example.com when the short name gives no usable domain', async () => {
    const U = await usersWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi' })
    expect(U.seedEmailDomain({ short: '¡¡', builtInLogo: false })).toBe('example.com')
    expect(U.seedEmailDomain({ short: 'Ngina', builtInLogo: false })).toBe('example.com')
  })

  it('honours SEED_ADMIN_EMAIL for the admin only', async () => {
    const U = await usersWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi Coast Safaris', SEED_ADMIN_EMAIL: 'owner@kaskazi.co.ke' })
    expect(U.seedEmails()).toMatchObject({ admin: 'owner@kaskazi.co.ke', sales: 'sales@kaskazi.local' })
  })
})
