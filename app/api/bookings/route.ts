import { NextResponse } from 'next/server'
import { getDestinationName } from '@/data/destinations'
import { getAllSeatNumbers } from '@/data/fleet'
import { getRoute } from '@/data/routes'
import { getSchedule } from '@/data/schedules'
import { bookingReferenceFromKey } from '@/lib/booking-reference'
import { formatSubmission, isBookableDate } from '@/lib/date-utils'
import { normalizeKenyanPhone } from '@/lib/phone-validation'
import { quoteForRoute } from '@/lib/pricing'
import { clientKey, rateLimit } from '@/lib/rate-limit'
import { sendBookingEmails } from '@/lib/resend'
import { bookingRequestSchema, cleanText, type ConfirmedBooking } from '@/lib/validation'

export const runtime = 'nodejs'

const MIN_FILL_MS = 1000
const MAX_BODY_BYTES = 8 * 1024

function fail(status: number, message: string, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, message, ...extra }, { status })
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) return fail(415, 'Unsupported request.')

  const limit = rateLimit(clientKey(request.headers))
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many booking attempts. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } },
    )
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return fail(413, 'Request too large.')

  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return fail(400, 'We could not read your booking. Please try again.')
  }

  const parsed = bookingRequestSchema.safeParse(json)
  if (!parsed.success) {
    console.error('[booking] Validation failed:', JSON.stringify(parsed.error.issues))
    return fail(422, 'Some booking details are missing or invalid. Please review and try again.')
  }
  const data = parsed.data

  // Honeypot or impossibly fast submission: respond as if accepted without sending anything.
  if (data.company || Date.now() - data.startedAt < MIN_FILL_MS) {
    return fail(422, 'Please review your details and try again.')
  }

  const route = getRoute(data.routeId)
  const schedule = getSchedule(data.scheduleId)
  if (!route || route.status !== 'active' || !schedule || schedule.routeId !== route.id) {
    return fail(422, 'That departure is no longer available. Please choose another.')
  }
  if (!isBookableDate(data.travelDate)) {
    return fail(422, 'Please choose a travel date from today onwards.')
  }

  const seats = [...new Set(data.seats)]
  const validSeats = new Set(getAllSeatNumbers(schedule.seatLayoutId))
  const blocked = new Set(schedule.unavailableSeats)
  if (
    seats.length !== data.passengers ||
    seats.some((s) => !validSeats.has(s) || blocked.has(s))
  ) {
    return fail(422, 'Please select one available seat for each passenger.')
  }

  const phone = normalizeKenyanPhone(data.phone)
  const mpesaPhone = normalizeKenyanPhone(data.mpesaPhone)
  if (!phone || !mpesaPhone) return fail(422, 'Please enter valid Kenyan phone numbers.')

  const quote = quoteForRoute(route.id, data.passengers)
  const submitted = formatSubmission()

  const booking: ConfirmedBooking = {
    reference: bookingReferenceFromKey(data.idempotencyKey),
    fullName: cleanText(data.fullName),
    phone,
    email: cleanText(data.email).toLowerCase(),
    mpesaPhone,
    origin: getDestinationName(route.originId),
    destination: getDestinationName(route.destinationId),
    travelDate: data.travelDate,
    departureTime: schedule.departureTime,
    arrivalTime: schedule.arrivalTime,
    passengers: data.passengers,
    seats: seats.sort((a, b) => Number(a) - Number(b)),
    farePerPassenger: quote.perPassenger,
    totalKes: quote.total,
    fareStatus: quote.status,
    paymentStatus: 'PENDING PAYMENT',
    submittedDate: submitted.date,
    submittedTime: submitted.time,
  }

  // Send emails - don't block booking success on email failure
  const emailResult = await sendBookingEmails(booking, data.idempotencyKey)
  if (!emailResult.ok) {
    console.error('[booking] Email delivery failed but booking accepted:', emailResult.reason)
  } else {
    console.log('[booking] Email delivery results - Business:', emailResult.businessSent, 'Customer:', emailResult.customerSent)
  }

  return NextResponse.json({
    ok: true,
    booking,
    businessEmailSent: emailResult.ok ? emailResult.businessSent : false,
    customerEmailSent: emailResult.ok ? emailResult.customerSent : false,
    customerEmailAddress: emailResult.ok ? emailResult.customerEmail : booking.email,
  })
}
