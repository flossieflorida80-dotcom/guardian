import type { Metadata } from 'next'
import { BookingFlow } from '@/components/booking/booking-flow'
import { PageHeader } from '@/components/page-header'
import { MAX_PASSENGERS_PER_BOOKING } from '@/data/company'
import { findRoute } from '@/data/routes'
import { isBookableDate, todayInNairobi } from '@/lib/date-utils'

export const metadata: Metadata = {
  title: 'Book a Ticket',
  description: 'Choose your departure and seats, then submit your booking. Pay by M-Pesa after confirmation.',
}

function pick(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams
  const from = pick(sp.from) ?? ''
  const to = pick(sp.to) ?? ''
  const dateParam = pick(sp.date)
  const date = dateParam && isBookableDate(dateParam) ? dateParam : todayInNairobi()
  const paxRaw = Number.parseInt(pick(sp.passengers) ?? '1', 10)
  const passengers = Number.isFinite(paxRaw) ? Math.min(Math.max(paxRaw, 1), MAX_PASSENGERS_PER_BOOKING) : 1
  const route = from && to ? findRoute(from, to) : null

  return (
    <>
      <PageHeader eyebrow="Booking" title="Book your seat" />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <BookingFlow key={`${from}-${to}-${date}-${passengers}`} from={from} to={to} date={date} passengers={passengers} routeId={route?.id ?? null} />
      </div>
    </>
  )
}
