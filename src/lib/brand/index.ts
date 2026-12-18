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
  /** Uploaded logo for light backgrounds (Business settings → Brand) */
  logo?: BrandImage | null
  /** Uploaded logo for dark backgrounds */
  logoOnDark?: BrandImage | null
  /** Main colour (buttons, highlights), e.g. "#C2621F" */
  accent?: string | null
  /** Dark colour (text, dark sections), e.g. "#0E2B27" */
  dark?: string | null
  /** No logo uploaded and this is the original installation: use the built-in logo files */
  builtInLogo: boolean
}

export type BrandImage = { url: string; width?: number | null; height?: number | null }

/**
 * A demonstration installation (Traildesk's showcase operator): never indexed by
 * search engines, says so in the footer, and never claims licences it does not hold.
 */
export const SHOWCASE = process.env.NEXT_PUBLIC_SHOWCASE === 'true'

/** The built-in logo files in public/brand belong to the original installation only. */
export const BUILT_IN_LOGO = !process.env.NEXT_PUBLIC_BRAND_NAME

const COUNTRIES: Record<string, string> = { KE: 'Kenya', TZ: 'Tanzania', UG: 'Uganda', RW: 'Rwanda', ET: 'Ethiopia', ZA: 'South Africa', BW: 'Botswana', NA: 'Namibia', ZM: 'Zambia', ZW: 'Zimbabwe' }

export const BRAND_DEFAULTS: Brand = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || 'Ngina Trails and Safaris',
  // like brandFrom: another brand without a short name uses its first word, never "Ngina"
  short: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME || (process.env.NEXT_PUBLIC_BRAND_NAME ? process.env.NEXT_PUBLIC_BRAND_NAME.trim().split(/\s+/)[0]! : 'Ngina'),
  town: process.env.NEXT_PUBLIC_BRAND_TOWN || 'Diani Beach',
  country: 'Kenya',
  builtInLogo: !process.env.NEXT_PUBLIC_BRAND_NAME,
}

const image = (v: unknown): BrandImage | null =>
  v && typeof v === 'object' && typeof (v as BrandImage).url === 'string' ? { url: (v as BrandImage).url, width: (v as BrandImage).width, height: (v as BrandImage).height } : null
const hex = (v: unknown) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim() : null)

type SettingsLike = {
  businessName?: string | null
  address?: { locality?: string | null; country?: string | null } | null
  search?: { alternateName?: string | null } | null
  brand?: { logo?: unknown; logoOnDark?: unknown; accentColor?: string | null; darkColor?: string | null } | null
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
    logo: image(s?.brand?.logo),
    logoOnDark: image(s?.brand?.logoOnDark),
    accent: hex(s?.brand?.accentColor),
    dark: hex(s?.brand?.darkColor),
    builtInLogo: BUILT_IN_LOGO && !image(s?.brand?.logo),
  }
}

/** Mix a hex colour with black (amount > 0) or white (amount < 0). Pure. */
export function shade(hexColour: string, amount: number): string {
  const n = parseInt(hexColour.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(amount >= 0 ? c * (1 - amount) : c + (255 - c) * -amount))
  return `#${ch.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

/** CSS that recolours the site with the operator's colours (empty when none are set). */
export function brandCss(b: Brand): string {
  const v: string[] = []
  if (b.accent) v.push(`--color-orange:${b.accent}`, `--color-orange-600:${shade(b.accent, 0.16)}`, `--color-orange-700:${shade(b.accent, 0.29)}`, `--color-orange-300:${shade(b.accent, -0.35)}`)
  if (b.dark) v.push(`--color-deep:${b.dark}`, `--color-night:${shade(b.dark, 0.28)}`)
  return v.length ? `:root{${v.join(';')}}` : ''
}

/** "Ngina Trails and Safaris · Diani Beach, Kenya" */
export const brandLine = (b: Brand) => `${b.name} · ${b.town}, ${b.country}`
/** "Diani Beach, Kenya" */
export const brandPlace = (b: Brand) => `${b.town}, ${b.country}`
