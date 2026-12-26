import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { VerificationBadge } from '@/components/verification-badge'
import { getDestinationName } from '@/data/destinations'
import { getFare } from '@/data/fares'
import { routes } from '@/data/routes'
import { getSchedulesForRoute } from '@/data/schedules'
import { formatTime } from '@/lib/date-utils'
import { formatKes } from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Routes, Schedules & Fares',
  description: 'Daily Guardian Coach services from Nairobi to Kisumu, Kisii and Busia, with departure times and fares in KES.',
}

export default function RoutesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Routes & fares"
        title="Where we travel"
        intro="We operate daily services on major routes including Nairobi to Kisumu, Kisii and Busia, among others. Call us to ask about routes not listed here."
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Routes, departure times and one-way fares</caption>
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Route</th>
                <th scope="col" className="px-4 py-3 font-semibold">Days</th>
                <th scope="col" className="px-4 py-3 font-semibold">Departure</th>
                <th scope="col" className="px-4 py-3 font-semibold">One-way fare</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => {
                const fare = getFare(route.id)
                const sched = getSchedulesForRoute(route.id)
                return (
                  <tr key={route.id} className="border-t align-top">
                    <th scope="row" className="px-4 py-4 font-semibold">
                      <Link href={`/routes/${route.slug}`} className="hover:underline">
                        {getDestinationName(route.originId)} → {getDestinationName(route.destinationId)}
                      </Link>
                      <p className="mt-1 text-xs font-normal text-muted-foreground">{route.region}</p>
                    </th>
                    <td className="px-4 py-4">{route.operatingDays}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1.5">
                        {sched.map((s) => (
                          <span key={s.id}>{formatTime(s.departureTime)}</span>
                        ))}
                        {sched[0] && <VerificationBadge status={sched[0].departureStatus} />}
                        {sched[0]?.departureTime === null && (
                          <span className="text-xs text-muted-foreground">Contact us to confirm</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="font-heading text-base font-bold">{formatKes(fare?.oneWayKes ?? null)}</span>
                        <VerificationBadge status={fare?.status ?? 'unpublished'} />
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/book?from=${route.originId}&to=${route.destinationId}`}
                        className="inline-flex rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground hover:bg-primary/90"
                      >
                        Book
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          The Guardian Coach does not publish passenger fares or full timetables online. Figures marked “indicative”
          come from public listings and are confirmed by our team when we contact you about your booking. All times are
          East Africa Time (EAT). Return services from Kisumu, Kisii and Busia are available on request — please call{' '}
          <a href="tel:+254735242920" className="font-medium text-primary underline">0735 242 920</a>.
        </p>
      </div>
    </>
  )
}
