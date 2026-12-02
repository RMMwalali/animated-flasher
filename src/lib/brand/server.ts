import type { Payload, PayloadRequest } from 'payload'
import { brandFrom, BRAND_DEFAULTS, type Brand } from './index'

let cached: { at: number; brand: Brand } | null = null

/** The current brand from Business settings (30 s cache; never throws). */
export async function currentBrand(p?: { payload: Payload } | PayloadRequest | Payload | null): Promise<Brand> {
  if (cached && Date.now() - cached.at < 30_000) return cached.brand
  try {
    let payload: Payload | null = null
    if (p && 'findGlobal' in p) payload = p as Payload
    else if (p && 'payload' in p) payload = p.payload
    else payload = await (await import('@/lib/content')).getPayloadSafe()
    if (!payload) return BRAND_DEFAULTS
    const s = await payload.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: true })
    const brand = brandFrom(s as never)
    cached = { at: Date.now(), brand }
    return brand
  } catch {
    return BRAND_DEFAULTS
  }
}

/** Forget the cached brand (called when Business settings are saved). */
export const resetBrandCache = () => {
  cached = null
}
