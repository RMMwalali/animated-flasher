import type { Metadata } from 'next'
import { KenyaMap } from '@/components/destinations/KenyaMap'
import { DestinationCard } from '@/components/page/Cards'
import { CtaBand } from '@/components/page/CtaBand'
import { PageHero } from '@/components/page/PageHero'
import { SectionHead } from '@/components/page/SectionHead'
import { getDestinations, getSettings } from '@/lib/content'
import { pageMeta } from '@/lib/seo/meta'
import { brandFrom } from '@/lib/brand'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [b, list] = [brandFrom(await getSettings()), await getDestinations()]
  return pageMeta({
    title: `Destinations: Kenya coast and safari parks from ${b.town}`,
    description: `${list.map((d) => d.name).join(', ')}: distances from ${b.town}, best months and key facts.`,
    path: '/destinations',
    ogTitle: 'Places we know well',
  })
}

const GROUPS = [
  { region: 'coast', eyebrow: 'The coast', title: 'Reefs, dhows and Swahili towns', tone: 'coast' },
  { region: 'safari', eyebrow: 'Safari', title: 'Parks and reserves', tone: 'cream' },
  { region: 'mountain', eyebrow: 'Mountain', title: 'High ground', tone: 'night' },
] as const

export default async function DestinationsPage() {
  const destinations = await getDestinations()
  const hero = destinations.find((d) => d.slug === 'amboseli')?.heroImage ?? destinations.find((d) => d.heroImage)?.heroImage
  return (
    <>
      <PageHero eyebrow="Destinations" title={`${destinations.length} places we know well.`} emphasis="know" intro={`Every journey starts from ${brandFrom(await getSettings()).town}. Here is where we go, how far it is, and when it is at its best.`} image={hero} tone="safari" crumbs={[{ name: 'Destinations', path: '/destinations' }]} />
      <section data-tone="cream" className="py-16 sm:py-24">
        <div className="gutter mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <KenyaMap destinations={destinations} />
          <SectionHead eyebrow="From our door" title="The coast by day, the wild beyond." emphasis="wild" intro="Shimba Hills is 45 minutes away and Tsavo East about three hours by road. Amboseli and Tsavo West combine into one road trip; the Mara, Samburu and Lake Nakuru are a short flight away." />
        </div>
      </section>
      {GROUPS.map((g) => {
        const list = destinations.filter((d) => d.region === g.region)
        if (!list.length) return null
        return (
          <section key={g.region} data-tone={g.tone} className="py-20 sm:py-24">
            <div className="gutter mx-auto max-w-7xl">
              <SectionHead eyebrow={g.eyebrow} title={g.title} />
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => <DestinationCard key={d.slug} d={d} />)}
              </div>
            </div>
          </section>
        )
      })}
      <CtaBand ctaId="destinations-cta" />
    </>
  )
}
