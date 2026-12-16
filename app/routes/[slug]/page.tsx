import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { TripSearch } from '@/components/trip-search'
import { VerificationBadge } from '@/components/verification-badge'
import { company } from '@/data/company'
import { getDestination, getDestinationName } from '@/data/destinations'
import { getFare } from '@/data/fares'
import { getRouteBySlug, routes } from '@/data/routes'
import { getSchedulesForRoute } from '@/data/schedules'
import { formatDuration, formatTime } from '@/lib/date-utils'
import { formatKes } from '@/lib/pricing'

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const route = getRouteBySlug((await params).slug)
  if (!route) return {}
  const name = `${getDestinationName(route.originId)} to ${getDestinationName(route.destinationId)}`
  return {
    title: `${name} Bus Tickets`,
    description: `Book a ${name} coach with The Guardian Coach. Daily departures, seat selection and M-Pesa payment.`,
  }
}

export default async function RouteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const route = getRouteBySlug((await params).slug)
  if (!route) notFound()
  const dest = getDestination(route.destinationId)
  const fare = getFare(route.id)
  const schedules = getSchedulesForRoute(route.id)
  const origin = getDestinationName(route.originId)

  return (
    <>
      <PageHeader eyebrow={route.region} title={`${origin} to ${dest?.name}`} intro={dest?.summary} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-5">
        <div className="flex flex-col gap-8 lg:col-span-3">
          {dest?.image && (
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Image src={dest.image} alt={`${dest.name}, ${dest.county}`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            </div>
          )}
          <section aria-labelledby="sched-heading" className="flex flex-col gap-4">
            <h2 id="sched-heading" className="text-2xl font-bold">Departures</h2>
            <ul className="flex flex-col gap-3">
              {schedules.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-heading text-xl font-bold">{formatTime(s.departureTime)}</span>
                    <span className="text-sm text-muted-foreground">
                      {s.vehicleType} · {route.operatingDays} · Journey {formatDuration(s.durationMinutes)}
                    </span>
                  </div>
                  <VerificationBadge status={s.departureStatus} />
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="fare-heading" className="flex flex-col gap-3">
            <h2 id="fare-heading" className="text-2xl font-bold">Fare</h2>
            <p className="flex flex-wrap items-center gap-3">
              <span className="font-heading text-3xl font-extrabold">{formatKes(fare?.oneWayKes ?? null)}</span>
              <span className="text-muted-foreground">per passenger, one way</span>
              <VerificationBadge status={fare?.status ?? 'unpublished'} />
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Onboard: {company.amenities.join(', ')}. Boarding from our {company.headOffice} office — exact boarding
              point is confirmed with your booking.
            </p>
          </section>
          <Link href="/routes" className="text-sm font-semibold text-primary hover:underline">
            ← All routes
          </Link>
        </div>
        <aside className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border bg-card p-5">
            <h2 className="mb-4 text-lg font-bold">Book this route</h2>
            <TripSearch initial={{ from: route.originId, to: route.destinationId }} />
          </div>
        </aside>
      </div>
    </>
  )
}
