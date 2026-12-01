import type { Metadata } from 'next'
import { Chapter } from '@/components/home/Chapter'
import { Closing } from '@/components/home/Closing'
import { Stage } from '@/components/home/Stage'
import { Journeys } from '@/components/home/Journeys'
import { Story } from '@/components/home/Story'
import { Trust } from '@/components/home/Trust'
import { WhenToGo } from '@/components/home/WhenToGo'
import { Reviews } from '@/components/social/Reviews'
import { TikTokSection } from '@/components/social/TikTokSection'
import { LogoIntro } from '@/components/site/WelcomeGate'
import { getHome, getSettings, getTrips } from '@/lib/content'
import { pageMeta } from '@/lib/seo/meta'
import { brandFrom, brandPlace } from '@/lib/brand'

export const revalidate = 3600

/** Home title and description come from Business settings → Search & Google. */
export async function generateMetadata(): Promise<Metadata> {
  const [home, settings] = await Promise.all([getHome(), getSettings()])
  const name = settings.search.siteName || settings.businessName
  const meta = pageMeta({
    title: settings.search.homeTitle || `${name} · Safaris and coastal tours from ${brandPlace(brandFrom(settings))}`,
    description: settings.search.defaultDescription || home.heroIntro || `Safaris and coastal journeys from ${brandPlace(brandFrom(settings))}.`,
    path: '/',
    ogTitle: home.heroStatement,
  })
  // the home title is used exactly as written (no " · site name" added)
  return { ...meta, title: { absolute: String((meta.title as { absolute?: string })?.absolute ?? meta.title) } }
}

export default async function HomePage() {
  const [home, settings, featured] = await Promise.all([getHome(), getSettings(), getTrips({ featured: true })])
  const trips = featured.length ? featured : (await getTrips()).slice(0, 6)
  return (
    <>
      {home.playIntro && <LogoIntro />}
      <Stage slides={home.stage} seconds={home.slideSeconds} film={home.film} title={`${settings.businessName}: safaris and coastal tours from ${brandPlace(brandFrom(settings))}`} />
      <Story home={home} />
      <Chapter chapter={home.coast} tone="coast" n={2} />
      <Chapter chapter={home.safari} tone="safari" n={3} flip />
      {trips.length > 0 && <Journeys trips={trips} town={brandFrom(settings).town} copy={{ eyebrow: home.journeysEyebrow, statement: home.journeysStatement, emphasis: home.journeysEmphasis, intro: home.journeysIntro }} />}
      <WhenToGo home={home} />
      <TikTokSection title={home.tiktokTitle} urls={home.tiktokVideos.map((v) => v.url)} profileUrl={settings.social.find((x) => x.platform === 'tiktok')?.url} />
      <Reviews settings={settings} />
      <Trust settings={settings} />
      <Closing home={home} />
    </>
  )
}
