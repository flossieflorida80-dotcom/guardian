import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { getDestination, getDestinationName } from '@/data/destinations'
import { getFare } from '@/data/fares'
import { routes } from '@/data/routes'
import { getSchedulesForRoute } from '@/data/schedules'
import { formatTime } from '@/lib/date-utils'
import { formatKes } from '@/lib/pricing'

export function RouteCards() {
  return (
    <section aria-labelledby="routes-heading" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 id="routes-heading" className="text-3xl font-bold text-balance">
            Popular routes
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Daily services on our major routes. Fares and times shown are indicative and confirmed when we call you.
          </p>
        </div>
        <Link href="/routes" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
          All routes and fares
        </Link>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {routes.slice(0, 9).map((route) => {
          const dest = getDestination(route.destinationId)
          const fare = getFare(route.id)
          const firstDeparture = getSchedulesForRoute(route.id)[0]
          return (
            <li key={route.id} className="group flex flex-col overflow-hidden rounded-xl border bg-card">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                {dest?.image ? (
                  <Image
                    src={dest.image}
                    alt={`${dest.name}, ${dest.county}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <span className="text-4xl font-heading font-bold">{dest?.name?.charAt(0) || '?'}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{route.region}</p>
                  <h3 className="text-xl font-bold">
                    {getDestinationName(route.originId)} to {dest?.name}
                  </h3>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">From</dt>
                    <dd className="font-heading text-lg font-bold">{formatKes(fare?.oneWayKes ?? null)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Departs</dt>
                    <dd className="font-heading text-lg font-bold">
                      {firstDeparture?.departureTime ? firstDeparture.departureTime : 'TBC'}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs text-muted-foreground">
                  {route.operatingDays} · {formatTime(firstDeparture?.departureTime ?? null)}
                </p>
                <Link
                  href={`/book?from=${route.originId}&to=${route.destinationId}`}
                  className="mt-auto inline-flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Book this route
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
