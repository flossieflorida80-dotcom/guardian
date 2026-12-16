import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Booking Terms' }

const terms = [
  'Submitting a booking creates a request with status PENDING. It is not a confirmed ticket.',
  'Our team will contact you to confirm availability, departure time and fare, then send an M-Pesa payment prompt to the number you provided.',
  'Your seat is secured only after payment is received. Unpaid bookings may be released.',
  'Seat choices are preferences. Final seat allocation is confirmed by the operator.',
  'Fares marked indicative may change and are confirmed before you pay.',
  'We will never ask for your M-Pesa PIN by phone, SMS or on this website.',
  'Your details are used only to process your booking and are sent to our booking team by email.',
]

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Terms" title="Booking terms" />
      <ol className="mx-auto flex max-w-3xl list-decimal flex-col gap-3 px-4 py-12 pl-10 leading-relaxed">
        {terms.map((t) => <li key={t}>{t}</li>)}
      </ol>
    </>
  )
}
