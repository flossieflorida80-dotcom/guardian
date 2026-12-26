import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { TripSearch } from '@/components/trip-search'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute, getDestinationsFromOrigin } from '@/data/routes'
import { getSchedulesForRoute } from '@/data/schedules'
import { isBookableDate, todayInNairobi } from '@/lib/date-utils'
import { formatKes, quoteForRoute } from '@/lib/pricing'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Choose Departure - Guardian Coach',
  description: 'Select your departure time and bus class.',
}

function pick(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v
}

export default async function DeparturePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams
  const from = pick(sp.from)
  const to = pick(sp.to)
  const date = pick(sp.date)
  const passengers = pick(sp.passengers)

  // Validate required params
  if (!from || !to || !date || !passengers) {
    redirect('/book')
  }

  if (!isBookableDate(date)) {
    redirect('/book')
  }

  const route = findRoute(from, to)
  if (!route) {
    redirect('/book')
  }

  const schedules = getSchedulesForRoute(route.id)
  const quote = quoteForRoute(route.id, Number(passengers))
  const totalKes = quote.total
  const farePerPassenger = quote.perPassenger

  return (
    <>
      <PageHeader eyebrow="Booking" title="Choose Your Departure" />
      <BookingProgress currentStep={2} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 rounded-lg bg-secondary p-4">
          <p className="text-sm text-secondary-foreground">
            <span className="font-semibold">Route:</span> {getDestinationName(from)} → {getDestinationName(to)}
            {' · '}
            <span className="font-semibold">Date:</span> {date}
            {' · '}
            <span className="font-semibold">Passengers:</span> {passengers}
          </p>
        </div>

        {schedules.length === 0 ? (
          <div className="rounded-lg border bg-card p-8 text-center">
            <p className="text-lg font-medium">No departures available for this route on {date}</p>
            <p className="mt-2 text-sm text-muted-foreground">Please try a different date or contact us at {company.bookingLine.display}</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {schedules.map((schedule) => (
              <button
                key={schedule.id}
                type="button"
                className="rounded-lg border bg-card p-6 text-left hover:border-primary hover:ring-2 hover:ring-ring transition-all"
                onClick={() => {
                  const params = new URLSearchParams({
                    from,
                    to,
                    date,
                    passengers,
                    scheduleId: schedule.id,
                  })
                  redirect(`/book/seats?${params.toString()}`)
                }}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-2xl font-bold">{schedule.departureTime}</p>
                    <p className="text-sm text-muted-foreground">
                      Bus Class: <span className="font-semibold text-foreground">{schedule.vehicleType}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{formatKes(totalKes)}</p>
                    <p className="text-xs text-muted-foreground">Total for {passengers} passenger(s)</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="mt-6">
          <button
            onClick={() => redirect('/book')}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Back to journey selection
          </button>
        </div>
      </div>
    </>
  )
}
