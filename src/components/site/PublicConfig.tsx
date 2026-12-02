'use client'
import { createContext, useContext, type ReactNode } from 'react'
import { BRAND_DEFAULTS, type Brand } from '@/lib/brand'

/** Public (never secret) settings the browser needs, set by the server layout. */
export type PublicConfig = { turnstileSiteKey?: string; whatsapp?: string; businessName: string; town: string; brand: Brand }

const Ctx = createContext<PublicConfig>({ businessName: BRAND_DEFAULTS.name, town: BRAND_DEFAULTS.town, brand: BRAND_DEFAULTS })

export function PublicConfigProvider({ value, children }: { value: PublicConfig; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const usePublicConfig = () => useContext(Ctx)
