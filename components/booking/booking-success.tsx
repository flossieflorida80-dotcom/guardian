import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { company } from '@/data/company'
import { formatTime, formatTravelDate } from '@/lib/date-utils'
import { formatKenyanPhone } from '@/lib/phone-validation'
import { formatKes } from '@/lib/pricing'
import type { ConfirmedBooking } from '@/lib/validation'

export function BookingSuccess({ booking, customerNotified }: { booking: ConfirmedBooking; customerNotified: boolean }) {
  const rows: [string, string][] = [
    ['Route', `${booking.origin} → ${booking.destination}`],
    ['Travel date', formatTravelDate(booking.travelDate)],
    ['Departure', formatTime(booking.departureTime)],
    ['Passengers', String(booking.passengers)],
    ['Seats', booking.seats.join(', ')],
    ['Total', formatKes(booking.totalKes)],
    ['M-Pesa number', formatKenyanPhone(booking.mpesaPhone)],
  ]
  return (
    <section aria-labelledby="success-h" role="status" className="mx-auto flex max-w-xl flex-col gap-6 rounded-2xl border bg-card p-6 md:p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h2 id="success-h" className="text-2xl font-bold">Booking request received</h2>
        <p className="text-sm text-muted-foreground">Your reference</p>
        <p className="rounded-lg bg-secondary px-4 py-2 font-heading text-2xl font-extrabold tracking-wider">{booking.reference}</p>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Payment: PENDING</span>
      </div>
      <dl className="divide-y rounded-xl border text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-2 text-sm leading-relaxed">
        <p>
          Our team will confirm your booking and send an M-Pesa prompt to {formatKenyanPhone(booking.mpesaPhone)}. Your
          seat is secured once payment is received. We will never ask for your PIN.
        </p>
        <p className="text-muted-foreground">
          {customerNotified
            ? `A copy has been emailed to ${booking.email}.`
            : 'Please note your reference — we could not send a confirmation email.'}{' '}
          Questions? Call{' '}
          <a href={`tel:${company.bookingLine.tel}`} className="font-medium text-primary underline">{company.bookingLine.display}</a>.
        </p>
      </div>
      <Link href="/" className="self-center text-sm font-semibold text-primary hover:underline">Back to home</Link>
    </section>
  )
}
