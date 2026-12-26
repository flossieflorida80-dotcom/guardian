'use client'

import { Check, Loader2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { BookingSuccess } from '@/components/booking/booking-success'
import { SeatMap } from '@/components/booking/seat-map'
import { TripSearch } from '@/components/trip-search'
import { VerificationBadge } from '@/components/verification-badge'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { getSeatLayout } from '@/data/fleet'
import { getSchedulesForRoute } from '@/data/schedules'
import { formatDuration, formatTime, formatTravelDate } from '@/lib/date-utils'
import { formatKes, quoteForRoute } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import { type ConfirmedBooking, type PassengerDetails, passengerDetailsSchema } from '@/lib/validation'

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive'

type Errors = Partial<Record<keyof PassengerDetails, string>>

const fields: { name: keyof PassengerDetails; label: string; type: string; autoComplete: string; hint?: string }[] = [
  { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', hint: 'e.g. 0712 345 678' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'mpesaPhone', label: 'M-Pesa number to bill', type: 'tel', autoComplete: 'tel', hint: 'We send the payment prompt here' },
]

export function BookingFlow({
  from,
  to,
  date,
  passengers,
  routeId,
}: {
  from: string
  to: string
  date: string
  passengers: number
  routeId: string | null
}) {
  const schedules = routeId ? getSchedulesForRoute(routeId) : []
  const [scheduleId, setScheduleId] = useState(schedules[0]?.id ?? '')
  const [seats, setSeats] = useState<string[]>([])
  const [details, setDetails] = useState<PassengerDetails>({ fullName: '', phone: '', email: '', mpesaPhone: '' })
  const [sameAsPhone, setSameAsPhone] = useState(true)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<{ 
    booking: ConfirmedBooking
    businessEmailSent: boolean
    customerEmailSent: boolean
    customerEmailAddress: string
  } | null>(null)
  const [startedAt] = useState(() => Date.now())
  const idempotencyKey = useRef<string | null>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  if (!routeId) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">1</span>
          STEP 1 – SELECT YOUR JOURNEY
        </div>
        <p className="rounded-lg border bg-card p-4 text-sm">
          {from && to ? 'We do not currently list a service on that route. ' : ''}Please select your departure town and destination to see available departures.
        </p>
        <div className="rounded-2xl border bg-card p-5">
          <TripSearch initial={{ from, to, date, passengers }} />
        </div>
      </div>
    )
  }

  if (result) return <BookingSuccess {...result} />

  const steps = [
    { step: 1, label: 'Select Journey', active: false },
    { step: 2, label: 'Choose Departure', active: true },
    { step: 3, label: 'Select Seats', active: false },
    { step: 4, label: 'Your Details', active: false },
    { step: 5, label: 'Review & Submit', active: false },
  ]

  const schedule = schedules.find((s) => s.id === scheduleId)
  const layout = schedule ? getSeatLayout(schedule.seatLayoutId) : undefined
  const quote = quoteForRoute(routeId, passengers)

  function invalidateKey() {
    idempotencyKey.current = null
  }

  function toggleSeat(seat: string) {
    invalidateKey()
    setSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : prev.length < passengers ? [...prev, seat] : prev,
    )
  }

  function update(name: keyof PassengerDetails, value: string) {
    invalidateKey()
    setDetails((d) => ({ ...d, [name]: value, ...(name === 'phone' && sameAsPhone ? { mpesaPhone: value } : {}) }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (submitting) return
    setFormError(null)

    const payload = { ...details, mpesaPhone: sameAsPhone ? details.phone : details.mpesaPhone }
    const parsed = passengerDetailsSchema.safeParse(payload)
    if (!parsed.success) {
      const next: Errors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof PassengerDetails
        if (!next[key]) next[key] = issue.message
      }
      setErrors(next)
      const first = Object.keys(next)[0]
      if (first) document.getElementById(`bk-${first}`)?.focus()
      return
    }
    if (!schedule) return setFormError('Choose a departure.')
    if (seats.length !== passengers) return setFormError(`Select ${passengers} seat${passengers > 1 ? 's' : ''} to continue.`)
    if (!acceptTerms) return setFormError('Please accept the booking terms to continue.')

    idempotencyKey.current ??= crypto.randomUUID()
    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...parsed.data,
          routeId,
          scheduleId: schedule.id,
          travelDate: date,
          passengers,
          seats,
          acceptTerms: true,
          idempotencyKey: idempotencyKey.current,
          startedAt,
          company: honeypot.current?.value ?? '',
        }),
      })
      const json = await res.json().catch(() => null)
      if (!res.ok || !json?.ok) {
        setFormError(json?.message ?? 'We could not submit your booking. Please try again.')
        return
      }
      setResult({ 
        booking: json.booking, 
        businessEmailSent: Boolean(json.businessEmailSent),
        customerEmailSent: Boolean(json.customerEmailSent),
        customerEmailAddress: json.customerEmailAddress || json.booking.email,
      })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setFormError(`Network error — nothing has been charged. Please try again or call ${company.bookingLine.display}.`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-sm font-medium text-muted-foreground">
          {steps.map((s) => (
            <div key={s.step} className="flex items-center gap-2 whitespace-nowrap">
              <span className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full text-xs',
                s.active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              )}>
                {s.step}
              </span>
              <span className={s.active ? 'text-foreground' : ''}>{s.label}</span>
              {s.step < steps.length && <span className="mx-1 text-muted-foreground">→</span>}
            </div>
          ))}
        </div>
        <section aria-labelledby="dep-h" className="flex flex-col gap-4">
          <h2 id="dep-h" className="text-xl font-bold">STEP 2 – CHOOSE YOUR DEPARTURE</h2>
          <div role="radiogroup" aria-labelledby="dep-h" className="flex flex-col gap-3">
            {schedules.map((s) => (
              <label
                key={s.id}
                className={cn(
                  'flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                  scheduleId === s.id && 'border-primary ring-1 ring-primary',
                )}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="schedule"
                    value={s.id}
                    checked={scheduleId === s.id}
                    onChange={() => {
                      invalidateKey()
                      setScheduleId(s.id)
                      setSeats([])
                    }}
                    className="size-4 accent-primary"
                  />
                  <span className="flex flex-col">
                    <span className="font-heading text-lg font-bold">{formatTime(s.departureTime)}</span>
                    <span className="text-sm text-muted-foreground">
                      {s.vehicleType} · {formatDuration(s.durationMinutes)}
                    </span>
                    {s.departureTime === null && (
                      <span className="text-xs text-muted-foreground">Contact us to confirm departure time</span>
                    )}
                  </span>
                </span>
                <VerificationBadge status={s.departureStatus} />
              </label>
            ))}
          </div>
        </section>

        {layout && schedule && (
          <section aria-labelledby="seat-h" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="seat-h" className="text-xl font-bold">STEP 3 – SELECT YOUR SEAT</h2>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {seats.length} of {passengers} selected
              </p>
            </div>
            <SeatMap rows={layout.rows} unavailable={schedule.unavailableSeats} selected={seats} max={passengers} onToggle={toggleSeat} />
            <p className="text-center text-xs text-muted-foreground">
              Seat choice is a preference; final allocation is confirmed by our team.
            </p>
          </section>
        )}

        <section aria-labelledby="det-h" className="flex flex-col gap-4">
          <h2 id="det-h" className="text-xl font-bold">STEP 4 – ENTER YOUR DETAILS</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => {
              if (f.name === 'mpesaPhone' && sameAsPhone) return null
              const err = errors[f.name]
              return (
                <div key={f.name} className="flex flex-col gap-1.5">
                  <label htmlFor={`bk-${f.name}`} className="text-sm font-medium">{f.label}</label>
                  <input
                    id={`bk-${f.name}`}
                    name={f.name}
                    type={f.type}
                    inputMode={f.type === 'tel' ? 'tel' : undefined}
                    autoComplete={f.autoComplete}
                    value={details[f.name]}
                    onChange={(e) => update(f.name, e.target.value)}
                    aria-invalid={Boolean(err)}
                    aria-describedby={err ? `bk-${f.name}-err` : f.hint ? `bk-${f.name}-hint` : undefined}
                    className={fieldClass}
                  />
                  {err ? (
                    <p id={`bk-${f.name}-err`} className="text-sm text-destructive">{err}</p>
                  ) : f.hint ? (
                    <p id={`bk-${f.name}-hint`} className="text-xs text-muted-foreground">{f.hint}</p>
                  ) : null}
                </div>
              )
            })}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={sameAsPhone}
              onChange={(e) => {
                invalidateKey()
                setSameAsPhone(e.target.checked)
                if (!e.target.checked) setDetails((d) => ({ ...d, mpesaPhone: '' }))
              }}
              className="size-4 accent-primary"
            />
            Bill M-Pesa to the same phone number
          </label>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
            <label htmlFor="bk-company">Company</label>
            <input id="bk-company" ref={honeypot} tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
        </section>
      </div>

      <aside className="lg:col-span-1">
        <div className="sticky top-24 flex flex-col gap-4 rounded-2xl border bg-card p-5">
          <h2 className="text-lg font-bold">STEP 5 – REVIEW AND SUBMIT</h2>
          <dl className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Route</dt><dd className="text-right font-medium">{getDestinationName(from)} → {getDestinationName(to)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Date</dt><dd className="text-right font-medium">{formatTravelDate(date)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Departure</dt><dd className="text-right font-medium">{formatTime(schedule?.departureTime ?? null)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Passengers</dt><dd className="font-medium">{passengers}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Seats</dt><dd className="font-medium">{seats.length ? [...seats].sort((a, b) => +a - +b).join(', ') : '—'}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Fare per passenger</dt><dd className="font-medium">{formatKes(quote.perPassenger)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Number of passengers</dt><dd className="font-medium">{passengers}</dd></div>
          </dl>
          <div className="flex items-center justify-between border-t border-dashed pt-3">
            <span className="font-semibold">Total amount</span>
            <span className="font-heading text-2xl font-extrabold">{formatKes(quote.total)}</span>
          </div>
          <VerificationBadge status={quote.status} />
          <label className="flex items-start gap-2 text-sm leading-relaxed">
            <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-1 size-4 accent-primary" />
            <span>
              I agree to the{' '}
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-primary underline">booking terms</a>
              {' '}and understand that this ticket is a booking confirmation only, valid for travel only after full payment has been completed and confirmed by The Guardian Coach.
            </span>
          </label>
          {formError && (
            <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{formError}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {submitting ? 'Submitting…' : 'CONFIRM BOOKING'}
          </button>
          <p className="text-xs text-muted-foreground">No payment is taken on this site. We never ask for your M-Pesa PIN. Payment is completed after booking confirmation.</p>
        </div>
      </aside>
    </form>
  )
}
