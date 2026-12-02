import { describe, expect, it } from 'vitest'
import { BRAND_DEFAULTS, brandCss, brandFrom, brandLine, brandPlace, shade } from '@/lib/brand'

describe('brand', () => {
  it('reads name, short name, town and country from Business settings', () => {
    const b = brandFrom({ businessName: 'Simba Coast Tours', address: { locality: 'Watamu', country: 'KE' }, search: { alternateName: 'Simba' } })
    expect(b).toMatchObject({ name: 'Simba Coast Tours', short: 'Simba', town: 'Watamu', country: 'Kenya', logo: null, accent: null })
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
    expect(brandFrom(null)).toMatchObject({ name: BRAND_DEFAULTS.name, short: BRAND_DEFAULTS.short, town: BRAND_DEFAULTS.town, builtInLogo: true })
  })
})

describe('brand logo and colours', () => {
  it('uses an uploaded logo and valid colours, never the built-in logo then', () => {
    const b = brandFrom({ businessName: 'Simba Coast Tours', brand: { logo: { url: '/media/simba.png', width: 400, height: 200 }, accentColor: '#1E6FB8', darkColor: 'oops' } })
    expect(b.logo).toEqual({ url: '/media/simba.png', width: 400, height: 200 })
    expect(b.builtInLogo).toBe(false)
    expect(b.accent).toBe('#1E6FB8')
    expect(b.dark).toBeNull()
  })
  it('recolours the site only when colours are set', () => {
    expect(brandCss(brandFrom({}))).toBe('')
    const css = brandCss(brandFrom({ brand: { accentColor: '#1E6FB8', darkColor: '#102030' } }))
    expect(css).toContain('--color-orange:#1E6FB8')
    expect(css).toContain('--color-deep:#102030')
  })
  it('makes darker and lighter shades', () => {
    expect(shade('#ffffff', 0.5)).toBe('#808080')
    expect(shade('#000000', -0.5)).toBe('#808080')
  })
})
