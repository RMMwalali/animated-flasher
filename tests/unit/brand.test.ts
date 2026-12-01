import { describe, expect, it } from 'vitest'
import { BRAND_DEFAULTS, brandFrom, brandLine, brandPlace } from '@/lib/brand'

describe('brand', () => {
  it('reads name, short name, town and country from Business settings', () => {
    const b = brandFrom({ businessName: 'Simba Coast Tours', address: { locality: 'Watamu', country: 'KE' }, search: { alternateName: 'Simba' } })
    expect(b).toEqual({ name: 'Simba Coast Tours', short: 'Simba', town: 'Watamu', country: 'Kenya' })
    expect(brandLine(b)).toBe('Simba Coast Tours · Watamu, Kenya')
    expect(brandPlace(b)).toBe('Watamu, Kenya')
  })
  it('makes a short name from the first word when none is set', () => {
    expect(brandFrom({ businessName: 'Kilima Safaris' }).short).toBe('Kilima')
  })
  it('names other East African countries', () => {
    expect(brandFrom({ address: { country: 'tz' } }).country).toBe('Tanzania')
  })
  it('falls back to the installation defaults', () => {
    expect(brandFrom(null)).toEqual(BRAND_DEFAULTS)
  })
})
