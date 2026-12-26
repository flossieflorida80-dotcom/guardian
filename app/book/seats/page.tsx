'use client'

import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { SeatSelection } from '@/components/booking/seat-selection'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute } from '@/data/routes'
import { getSchedule } from '@/data/schedules'
import { isBookableDate } from '@/lib/date-utils'
import { formatTime } from '@/lib/date-utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function SeatsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')
  const passengers = searchParams.get('passengers')
  const scheduleId = searchParams.get('scheduleId')

  // Validate required params
  if (!from || !to || !date || !passengers || !scheduleId) {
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

  const schedule = getSchedule(scheduleId)
  if (!schedule || schedule.routeId !== route.id) {
    router.push('/book')
    return null
  }

  const handleSeatsSelected = (seats: string[]) => {
    const params = new URLSearchParams({
      from,
      to,
      date,
      passengers,
      scheduleId,
      seats: seats.join(','),
    })
    router.push(`/book/passenger?${params.toString()}`)
  }

  const handleBack = () => {
    const params = new URLSearchParams({ from, to, date, passengers })
    router.push(`/book/departure?${params.toString()}`)
  }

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
            <span className="font-semibold">Departure:</span> {formatTime(schedule.departureTime)}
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
          onSeatsSelected={handleSeatsSelected}
        />

        <div className="mt-6">
          <button
            onClick={handleBack}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Back to departure selection
          </button>
        </div>
      </div>
    </>
  )
}

export default function SeatsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>}>
      <SeatsContent />
    </Suspense>
  )
}
