/**
 * Who the website belongs to. Everything that names the business or its home
 * town comes from here, so one platform can serve any operator.
 *
 * - At runtime the names come from Business settings in the admin
 *   (business name, "also known as", town).
 * - BRAND_DEFAULTS cover the few places that run before the database can be
 *   read (browser tab template, app manifest fallback, admin title). Set them
 *   per installation with NEXT_PUBLIC_BRAND_NAME, NEXT_PUBLIC_BRAND_SHORT_NAME
 *   and NEXT_PUBLIC_BRAND_TOWN (see .env.example).
 */
export type Brand = {
  /** Full business name, e.g. "Ngina Trails and Safaris" */
  name: string
  /** Short name guests use, e.g. "Ngina" */
  short: string
  /** Home town, e.g. "Diani Beach" */
  town: string
  /** Country, e.g. "Kenya" */
  country: string
}

const COUNTRIES: Record<string, string> = { KE: 'Kenya', TZ: 'Tanzania', UG: 'Uganda', RW: 'Rwanda', ET: 'Ethiopia', ZA: 'South Africa', BW: 'Botswana', NA: 'Namibia', ZM: 'Zambia', ZW: 'Zimbabwe' }

export const BRAND_DEFAULTS: Brand = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || 'Ngina Trails and Safaris',
  short: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME || 'Ngina',
  town: process.env.NEXT_PUBLIC_BRAND_TOWN || 'Diani Beach',
  country: 'Kenya',
}

type SettingsLike = {
  businessName?: string | null
  address?: { locality?: string | null; country?: string | null } | null
  search?: { alternateName?: string | null } | null
}

/** The brand from Business settings, falling back to the installation defaults. Pure. */
export function brandFrom(s?: SettingsLike | null): Brand {
  const name = s?.businessName?.trim() || BRAND_DEFAULTS.name
  const code = s?.address?.country?.trim().toUpperCase()
  return {
    name,
    short: s?.search?.alternateName?.trim() || (name === BRAND_DEFAULTS.name ? BRAND_DEFAULTS.short : name.split(/\s+/)[0]!),
    town: s?.address?.locality?.trim() || BRAND_DEFAULTS.town,
    country: (code && COUNTRIES[code]) || code || BRAND_DEFAULTS.country,
  }
}

/** "Ngina Trails and Safaris · Diani Beach, Kenya" */
export const brandLine = (b: Brand) => `${b.name} · ${b.town}, ${b.country}`
/** "Diani Beach, Kenya" */
export const brandPlace = (b: Brand) => `${b.town}, ${b.country}`
