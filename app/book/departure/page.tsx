'use client'

import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute } from '@/data/routes'
import { getSchedulesForRoute } from '@/data/schedules'
import { isBookableDate } from '@/lib/date-utils'
import { formatKes, quoteForRoute } from '@/lib/pricing'
import { formatTime } from '@/lib/date-utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function DepartureContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')
  const passengers = searchParams.get('passengers')

  // Validate required params
  if (!from || !to || !date || !passengers) {
    router.push('/book')
    return null
  }

  if (!isBookableDate(date)) {
    router.push('/book')
    return null
  }

  const route = findRoute(from, to)
  if (!route) {
    router.push('/book')
    return null
  }

  const schedules = getSchedulesForRoute(route.id)
  const quote = quoteForRoute(route.id, Number(passengers))
  const totalKes = quote.total
  const farePerPassenger = quote.perPassenger

  const handleSelectDeparture = (scheduleId: string) => {
    const params = new URLSearchParams({
      from,
      to,
      date,
      passengers,
      scheduleId,
    })
    router.push(`/book/seats?${params.toString()}`)
  }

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
                onClick={() => handleSelectDeparture(schedule.id)}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-2xl font-bold">{formatTime(schedule.departureTime)}</p>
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
            onClick={() => router.push('/book')}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Back to journey selection
          </button>
        </div>
      </div>
    </>
  )
}

export default function DeparturePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>}>
      <DepartureContent />
    </Suspense>
  )
}
