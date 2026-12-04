import { afterEach, describe, expect, it, vi } from 'vitest'

/** sample.ts reads the installation's brand when it is imported, so each case imports it afresh. */
async function sampleWith(env: Record<string, string>) {
  vi.resetModules()
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v)
  return import('@/content/sample')
}

afterEach(() => vi.unstubAllEnvs())

describe('sample content', () => {
  it('keeps the original installation\'s own name and contacts', async () => {
    const S = await sampleWith({})
    expect(S.sampleSettings.businessName).toBe('Ngina Trails and Safaris')
    expect(S.sampleSettings.email).toBe('cngina35@gmail.com')
    expect(S.sampleSettings.trust.length).toBeGreaterThan(0)
    expect(S.sampleSettings.search.hideFromSearch).toBe(false)
  })

  it('never gives another operator Ngina\'s name or contact details', async () => {
    const S = await sampleWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi Coast Safaris', NEXT_PUBLIC_BRAND_SHORT_NAME: 'Kaskazi', NEXT_PUBLIC_BRAND_TOWN: 'Diani Beach' })
    const all = JSON.stringify([S.sampleSettings, S.sampleHome, S.sampleAuthor, S.samplePages, S.samplePosts, S.sampleTrips, S.sampleDestinations])
    expect(all).not.toMatch(/ngina|720 972 512/i)
    expect(S.sampleSettings).toMatchObject({ businessName: 'Kaskazi Coast Safaris', email: '', phone: '', search: { alternateName: 'Kaskazi' } })
    expect(S.sampleAuthor.name).toBe('The Kaskazi guiding team')
    // a real operator still gets placeholders to fill in with their own licences
    expect(S.sampleSettings.trust.length).toBeGreaterThan(0)
  })

  it('a showcase claims no licences and stays out of search engines', async () => {
    const S = await sampleWith({ NEXT_PUBLIC_BRAND_NAME: 'Kaskazi Coast Safaris', NEXT_PUBLIC_SHOWCASE: 'true' })
    expect(S.sampleSettings.trust).toEqual([])
    expect(S.sampleSettings.search.hideFromSearch).toBe(true)
  })
})
