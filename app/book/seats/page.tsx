import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { SeatSelection } from '@/components/booking/seat-selection'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute } from '@/data/routes'
import { getSchedule } from '@/data/schedules'
import { isBookableDate } from '@/lib/date-utils'
import { formatKes, quoteForRoute } from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Select Seats - Guardian Coach',
  description: 'Choose your preferred seats on the bus.',
}

function pick(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v
}

export default async function SeatsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams
  const from = pick(sp.from)
  const to = pick(sp.to)
  const date = pick(sp.date)
  const passengers = pick(sp.passengers)
  const scheduleId = pick(sp.scheduleId)

  // Validate required params
  if (!from || !to || !date || !passengers || !scheduleId) {
    redirect('/book')
  }

  if (!isBookableDate(date)) {
    redirect('/book')
  }

  const route = findRoute(from, to)
  if (!route) {
    redirect('/book')
  }

  const schedule = getSchedule(scheduleId)
  if (!schedule || schedule.routeId !== route.id) {
    redirect('/book')
  }

  const quote = quoteForRoute(route.id, Number(passengers))

  return (
    <>
      <PageHeader eyebrow="Booking" title="Select Your Seats" />
      <BookingProgress currentStep={3} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 rounded-lg bg-secondary p-4">
          <p className="text-sm text-secondary-foreground">
            <span className="font-semibold">Route:</span> {getDestinationName(from)} → {getDestinationName(to)}
            {' · '}
            <span className="font-semibold">Date:</span> {date}
            {' · '}
            <span className="font-semibold">Departure:</span> {schedule.departureTime}
            {' · '}
            <span className="font-semibold">Passengers:</span> {passengers}
          </p>
        </div>

        <div className="mb-6 text-center">
          <p className="text-sm text-muted-foreground">
            Select {passengers} seat{Number(passengers) > 1 ? 's' : ''} · {schedule.vehicleType}
          </p>
        </div>

        <SeatSelection
          scheduleId={scheduleId}
          passengers={Number(passengers)}
          onSeatsSelected={(seats) => {
            const params = new URLSearchParams({
              from,
              to,
              date,
              passengers,
              scheduleId,
              seats: seats.join(','),
            })
            redirect(`/book/passenger?${params.toString()}`)
          }}
        />

        <div className="mt-6">
          <button
            onClick={() => {
              const params = new URLSearchParams({ from, to, date, passengers })
              redirect(`/book/departure?${params.toString()}`)
            }}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Back to departure selection
          </button>
        </div>
      </div>
    </>
  )
}
