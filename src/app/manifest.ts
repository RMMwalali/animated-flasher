import type { MetadataRoute } from 'next'
import { getSettings } from '@/lib/content'
import { brandFrom, brandPlace } from '@/lib/brand'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const s = await getSettings()
  const b = brandFrom(s)
  return {
    name: b.name,
    short_name: b.short,
    description: s.tagline || `Safaris and coastal journeys from ${brandPlace(b)}`,
    start_url: '/',
    display: 'standalone',
    background_color: '#efece5',
    theme_color: '#0e2b27',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
