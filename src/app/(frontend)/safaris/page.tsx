import type { Metadata } from 'next'
import { TripIndexPage, TYPE_META } from '@/components/journeys/TripIndexPage'
import { pageMeta } from '@/lib/seo/meta'
import { getSettings } from '@/lib/content'
import { brandFrom } from '@/lib/brand'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const b = brandFrom(await getSettings())
  return pageMeta({
    title: `${TYPE_META.safari.name} from ${b.town}, ${b.country}`,
    description: TYPE_META.safari.intro,
    path: TYPE_META.safari.path,
    ogTitle: TYPE_META.safari.title,
  })
}

export default function Page() {
  return <TripIndexPage type="safari" />
}
