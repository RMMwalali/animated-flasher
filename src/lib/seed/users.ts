/**
 * Logins the seed creates (admin, sample sales agent, content editor).
 * The original installation keeps its @ngina.local addresses; any other
 * brand (or a showcase) gets addresses made from its own short name, so a
 * demo database never names Ngina in the Users list or as the assigned agent.
 * Imported by scripts/seed.ts and the e2e setup, so it uses relative imports only.
 */
import { BRAND_DEFAULTS, type Brand } from '../brand'

/** "Kaskazi Coast" → "kaskazi-coast"; empty when nothing usable is left. */
export const slugify = (s: string) =>
  s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export function seedEmailDomain(brand: Pick<Brand, 'short' | 'builtInLogo'> = BRAND_DEFAULTS): string {
  if (brand.builtInLogo) return 'ngina.local'
  const slug = slugify(brand.short)
  return slug && !slug.includes('ngina') ? `${slug}.local` : 'example.com'
}

export function seedEmails(brand: Pick<Brand, 'short' | 'builtInLogo'> = BRAND_DEFAULTS, env: Record<string, string | undefined> = process.env) {
  const domain = seedEmailDomain(brand)
  return {
    admin: env.SEED_ADMIN_EMAIL?.trim() || `admin@${domain}`,
    sales: `sales@${domain}`,
    editor: `editor@${domain}`,
  }
}
