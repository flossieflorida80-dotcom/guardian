'use client'

import { Suspense } from 'react'
import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute } from '@/data/routes'
import { getSchedule } from '@/data/schedules'
import { formatTime, formatTravelDate } from '@/lib/date-utils'
import { formatKenyanPhone } from '@/lib/phone-validation'
import { formatKes, quoteForRoute } from '@/lib/pricing'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'

function ReviewContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')
  const passengers = searchParams.get('passengers')
  const scheduleId = searchParams.get('scheduleId')
  const seats = searchParams.get('seats')
  const fullName = searchParams.get('fullName')
  const phone = searchParams.get('phone')
  const email = searchParams.get('email')
  const mpesaPhone = searchParams.get('mpesaPhone')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [startedAt] = useState(() => Date.now())

  const route = from && to ? findRoute(from, to) : null
  const schedule = scheduleId ? getSchedule(scheduleId) : null
  const quote = route ? quoteForRoute(route.id, Number(passengers)) : null
  const seatList = seats ? seats.split(',') : []
  const farePerPassenger = quote?.perPassenger || null
  const totalKes = quote?.total || null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!from || !to || !date || !passengers || !scheduleId || !seats || !fullName || !phone || !email || !mpesaPhone) {
      setError('Missing required information')
      return
    }
    if (!acceptTerms) {
      setError('Please accept the booking terms to continue')
      return
    }

    setSubmitting(true)
    setError(null)

    // Generate a proper UUID for idempotencyKey
    const generateUUID = () => {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0
        const v = c === 'x' ? r : (r & 0x3 | 0x8)
        return v.toString(16)
      })
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routeId: route?.id,
          scheduleId,
          seats: seatList,
          passengers: Number(passengers),
          fullName,
          phone,
          email,
          mpesaPhone,
          travelDate: date,
          idempotencyKey: generateUUID(),
          startedAt,
          honeypot: '',
          acceptTerms: true,
        }),
      })

      const json = await response.json().catch(() => null)
      if (!response.ok || !json?.ok) {
        setError(json?.message ?? 'We could not submit your booking. Please try again.')
        setSubmitting(false)
        return
      }

      const params = new URLSearchParams({
        reference: json.booking.reference,
        businessEmailSent: String(json.businessEmailSent),
        customerEmailSent: String(json.customerEmailSent),
        customerEmailAddress: json.customerEmailAddress || email,
        fullName: json.booking.fullName,
        phone: json.booking.phone,
        email: json.booking.email,
        mpesaPhone: json.booking.mpesaPhone,
        origin: json.booking.origin,
        destination: json.booking.destination,
        travelDate: json.booking.travelDate,
        departureTime: json.booking.departureTime || '',
        arrivalTime: json.booking.arrivalTime || '',
        passengers: String(json.booking.passengers),
        seats: json.booking.seats.join(','),
        farePerPassenger: String(json.booking.farePerPassenger),
        totalKes: String(json.booking.totalKes),
        paymentStatus: json.booking.paymentStatus,
        fareStatus: json.booking.fareStatus,
        submittedDate: json.booking.submittedDate,
        submittedTime: json.booking.submittedTime,
      })
      router.push(`/book/confirmation?${params.toString()}`)
    } catch {
      setError(`Network error — nothing has been charged. Please try again or call ${company.bookingLine.display}.`)
      setSubmitting(false)
    }
  }

  function handleBack() {
    const params = new URLSearchParams({
      from: from || '',
      to: to || '',
      date: date || '',
      passengers: passengers || '1',
      scheduleId: scheduleId || '',
      seats: seats || '',
      fullName: fullName || '',
      phone: phone || '',
      email: email || '',
      mpesaPhone: mpesaPhone || '',
    })
    router.push(`/book/passenger?${params.toString()}`)
  }

  const rows: [string, string][] = [
    ['Route', `${from && to ? `${getDestinationName(from)} → ${getDestinationName(to)}` : 'N/A'}`],
    ['Travel Date', date ? formatTravelDate(date) : 'N/A'],
    ['Departure Time', schedule ? formatTime(schedule.departureTime) : 'N/A'],
    ['Bus Class', schedule?.vehicleType || 'N/A'],
    ['Seats', seatList.join(', ') || 'N/A'],
    ['Passengers', passengers || '1'],
    ['Fare Per Passenger', farePerPassenger ? formatKes(farePerPassenger) : 'N/A'],
    ['Total Amount', totalKes ? formatKes(totalKes) : 'N/A'],
    ['Passenger Name', fullName || 'N/A'],
    ['Phone', phone ? formatKenyanPhone(phone) : 'N/A'],
    ['Email', email || 'N/A'],
    ['M-Pesa Number', mpesaPhone ? formatKenyanPhone(mpesaPhone) : 'N/A'],
  ]

  return (
    <>
      <PageHeader eyebrow="Booking" title="Review Your Booking" />
      <BookingProgress currentStep={5} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <form onSubmit={handleSubmit}>
          <div className="mb-6 rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-lg font-bold">Booking Summary</h2>
            <dl className="divide-y text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mb-6 rounded-lg bg-amber-50 border border-amber-200 p-4">
            <h3 className="font-bold text-sm text-amber-900 mb-2">IMPORTANT PAYMENT NOTICE</h3>
            <p className="text-xs text-amber-800 leading-relaxed">
              This booking is only valid for travel after full payment has been completed and verified by The Guardian Coach. Payment instructions will be sent by our support team or you will receive an M-Pesa prompt on your registered phone number. Please complete payment to secure your booking.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4">
              <p className="text-sm font-medium text-destructive">{error}</p>
            </div>
          )}

          <div className="mb-6 flex items-start gap-3">
            <input
              type="checkbox"
              id="acceptTerms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-1"
            />
            <label htmlFor="acceptTerms" className="text-sm leading-relaxed">
              I accept the booking terms and conditions. I understand that this booking is only valid after full payment has been completed and verified by The Guardian Coach.
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={submitting}
              className="rounded-lg border border-input bg-card px-6 py-3 font-semibold hover:bg-accent disabled:opacity-60"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="inline size-4 animate-spin mr-2" aria-hidden="true" />
                  Submitting Booking...
                </>
              ) : (
                'Confirm Booking'
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default function ReviewPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>}>
      <ReviewContent />
    </Suspense>
  )
}
