import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { BookingProgress } from '@/components/booking/booking-progress'
import { PageHeader } from '@/components/page-header'
import { TripSearch } from '@/components/trip-search'
import { MAX_PASSENGERS_PER_BOOKING } from '@/data/company'
import { isBookableDate, todayInNairobi } from '@/lib/date-utils'

export const metadata: Metadata = {
  title: 'Book a Ticket',
  description: 'Choose your departure and seats, then submit your booking. Pay by M-Pesa after confirmation.',
}

export default async function BookPage() {
  return (
    <>
      <PageHeader eyebrow="Booking" title="Select Your Journey" />
      <BookingProgress currentStep={1} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <TripSearch />
      </div>
    </>
  )
}
