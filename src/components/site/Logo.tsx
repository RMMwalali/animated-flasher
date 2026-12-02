'use client'
import Image from 'next/image'
import { usePublicConfig } from './PublicConfig'

/**
 * Brand marks rendered as CSS masks of the traced SVGs, so one file can take
 * any colour (currentColor) without redrawing the logo.
 */
export function MaskedSvg({ src, ratio, className = '', label }: { src: string; ratio: number; className?: string; label?: string }) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block bg-current ${className}`}
      style={{ aspectRatio: String(ratio), mask: `url(${src}) center / contain no-repeat`, WebkitMask: `url(${src}) center / contain no-repeat` }}
    />
  )
}

/**
 * The operator's logo from Business settings → Brand (`colour` for light
 * backgrounds, `light` for dark ones). Without an upload: the original
 * installation's built-in logo files, otherwise the business name set in the
 * site's display type, so a new operator never shows someone else's logo.
 */
export function BrandLogo({ variant = 'colour', className = '', priority = false, sizes = '120px' }: { variant?: 'colour' | 'light'; className?: string; priority?: boolean; sizes?: string }) {
  const { brand } = usePublicConfig()
  const alt = `${brand.name}, ${brand.town}, ${brand.country}`
  const uploaded = variant === 'light' ? (brand.logoOnDark ?? brand.logo) : brand.logo
  if (uploaded) {
    // sized by width (footer) or by height (header): the other side follows the logo's shape
    const byWidth = /(^|\s)w-/.test(className)
    // a plain <img>: logos are small, may be SVG, and may live on another host (photo storage)
    // eslint-disable-next-line @next/next/no-img-element
    const img = <img src={uploaded.url} alt={alt} width={uploaded.width || undefined} height={uploaded.height || undefined} loading={priority ? 'eager' : 'lazy'} className={`${byWidth ? 'h-auto' : 'w-auto max-w-[240px]'} object-contain ${className}`} />
    // on a dark background without a light version: a small cream panel keeps a dark logo readable
    if (variant === 'light' && !brand.logoOnDark) {
      return (
        <span className={`inline-flex items-center justify-center rounded-xl bg-cream px-3 py-2 ${className}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={uploaded.url} alt={alt} loading={priority ? 'eager' : 'lazy'} className={byWidth ? 'h-auto w-full object-contain' : 'h-full max-h-full w-auto max-w-[220px] object-contain'} />
        </span>
      )
    }
    return img
  }
  if (brand.builtInLogo) {
    return (
      <Image
        src={variant === 'light' ? '/brand/logo-full-light.png' : '/brand/logo-full.png'}
        alt={alt}
        width={1200}
        height={999}
        sizes={sizes}
        priority={priority}
        className={`h-auto w-auto ${className}`}
      />
    )
  }
  return (
    <span role="img" aria-label={alt} className={`flex items-center justify-center text-center font-display text-2xl font-medium leading-none sm:text-3xl ${variant === 'light' ? 'text-cream' : 'text-deep'} ${className} !h-auto`}>
      {brand.name}
    </span>
  )
}

/** Header: swaps between the two versions with the header's background. */
export function HeaderLogo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`relative grid ${className}`}>
      <BrandLogo variant="light" priority className={`col-start-1 row-start-1 h-[60px] transition-opacity duration-500 sm:h-[72px] ${light ? 'opacity-0' : 'opacity-100'}`} />
      <BrandLogo variant="colour" priority className={`col-start-1 row-start-1 h-[60px] transition-opacity duration-500 sm:h-[72px] ${light ? 'opacity-100' : 'opacity-0'}`} />
    </span>
  )
}

/** "Diani Beach, Kenya" under the logo: the traced line for the original installation, plain text otherwise. */
export function LocationLine({ className = '' }: { className?: string }) {
  const { brand } = usePublicConfig()
  const place = `${brand.town}, ${brand.country}`
  if (brand.builtInLogo) return <MaskedSvg src="/brand/location-line.svg" ratio={1254 / 97} className={className} label={place} />
  return <span className={`block text-xs font-semibold uppercase tracking-[0.18em] ${className} !h-auto`}>{place}</span>
}
