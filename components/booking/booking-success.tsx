import { CheckCircle2, Download } from 'lucide-react'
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

  const handleDownloadTicket = async () => {
    try {
      const params = new URLSearchParams({
        fullName: booking.fullName,
        origin: booking.origin,
        destination: booking.destination,
        travelDate: booking.travelDate,
        departureTime: booking.departureTime || 'TBC',
        passengers: String(booking.passengers),
        seats: booking.seats.join(', '),
        totalKes: String(booking.totalKes),
        farePerPassenger: String(booking.farePerPassenger),
      })
      const response = await fetch(`/api/ticket/${booking.reference}?${params.toString()}`, {
        method: 'GET',
      })
      if (!response.ok) {
        throw new Error('Failed to generate ticket')
      }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Guardian-COACH-Ticket-${booking.reference}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
      alert('Failed to download ticket. Please try again or contact support.')
    }
  }

  return (
    <section aria-labelledby="success-h" role="status" className="mx-auto flex max-w-xl flex-col gap-6 rounded-2xl border bg-card p-6 md:p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h2 id="success-h" className="text-2xl font-bold">Booking Submitted Successfully!</h2>
        <p className="text-sm text-muted-foreground">Your booking reference</p>
        <p className="rounded-lg bg-secondary px-4 py-2 font-heading text-2xl font-extrabold tracking-wider">{booking.reference}</p>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">PAYMENT STATUS: PENDING PAYMENT</span>
      </div>

      <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
        <h3 className="font-bold text-sm text-amber-900 mb-2">IMPORTANT PAYMENT NOTICE</h3>
        <p className="text-xs text-amber-800 leading-relaxed">
          This ticket is a booking confirmation only and is valid for travel only after full payment has been completed and confirmed by The Guardian Coach. The applicable payment instructions will be sent by our support team, or you will receive a payment prompt on your registered phone number where that payment option is available. Please complete payment to secure your booking. Your booking will only be approved after payment has been successfully received and verified.
        </p>
      </div>

      <dl className="divide-y rounded-xl border text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      <button
        onClick={handleDownloadTicket}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
      >
        <Download className="size-4" aria-hidden="true" />
        Download Ticket
      </button>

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
