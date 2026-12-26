import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { PassengerForm } from '@/components/booking/passenger-form'
import { getDestinationName } from '@/data/destinations'
import { findRoute } from '@/data/routes'
import { getSchedule } from '@/data/schedules'
import { isBookableDate } from '@/lib/date-utils'

export const metadata: Metadata = {
  title: 'Passenger Information - Guardian Coach',
  description: 'Enter your passenger details.',
}

function pick(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v
}

export default async function PassengerPage({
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
  const seats = pick(sp.seats)

  // Validate required params
  if (!from || !to || !date || !passengers || !scheduleId || !seats) {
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

  return (
    <>
      <PageHeader eyebrow="Booking" title="Passenger Information" />
      <BookingProgress currentStep={4} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 rounded-lg bg-secondary p-4">
          <p className="text-sm text-secondary-foreground">
            <span className="font-semibold">Route:</span> {getDestinationName(from)} → {getDestinationName(to)}
            {' · '}
            <span className="font-semibold">Date:</span> {date}
            {' · '}
            <span className="font-semibold">Seats:</span> {seats}
          </p>
        </div>

        <PassengerForm
          from={from}
          to={to}
          date={date}
          passengers={passengers}
          scheduleId={scheduleId}
          seats={seats}
        />
      </div>
    </>
  )
}
