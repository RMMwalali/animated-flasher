import { Icon } from '@/components/icons/Icon'
import { currentBrand } from '@/lib/brand/server'

/** Login page logo: the operator's logo from Business settings → Brand (or the built-in one, or the name). */
export async function AdminLogo() {
  const brand = await currentBrand()
  const alt = `${brand.name}, ${brand.town}, ${brand.country}`
  return (
    <div className="ng-admin-logo">
      {brand.logo ? (
        <img src={brand.logo.url} alt={alt} style={{ maxWidth: 220, maxHeight: 183, width: 'auto', height: 'auto' }} />
      ) : brand.builtInLogo ? (
        <img src="/brand/logo-full.png" alt={alt} width={220} height={183} />
      ) : (
        <p style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>{brand.name}</p>
      )}
      <p className="ng-label">Back office</p>
    </div>
  )
}

/** Nav icon (top-left of the admin). */
export async function AdminIcon() {
  const brand = await currentBrand()
  if (brand.logo) return <img src={brand.logo.url} alt="" style={{ height: 22, width: 'auto' }} className="ng-admin-icon" />
  if (brand.builtInLogo) return <img src="/brand/mark-deep.svg" alt="" width={44} height={22} className="ng-admin-icon" />
  return <span className="ng-admin-icon" style={{ fontWeight: 700 }}>{brand.short}</span>
}

export function AdminArrow() {
  return <Icon name="arrow-right" size={16} />
}
