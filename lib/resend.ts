import 'server-only'
import { Resend } from 'resend'
import { customerEmail, operatorEmail } from '@/lib/email-templates'
import type { ConfirmedBooking } from '@/lib/validation'

let client: Resend | null = null

function getConfig() {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.BOOKING_SENDER_EMAIL || process.env.RESEND_FROM_EMAIL
  const to = process.env.BOOKING_RECEIVER_EMAIL
  if (!apiKey || !from || !to) return null
  client ??= new Resend(apiKey)
  return { resend: client, from, to }
}

export type SendResult =
  | { ok: true; businessSent: boolean; customerSent: boolean; customerEmail: string }
  | { ok: false; reason: 'not_configured' | 'business_failed' }

export async function sendBookingEmails(
  booking: ConfirmedBooking,
  idempotencyKey: string,
): Promise<SendResult> {
  const config = getConfig()
  if (!config) {
    console.error('[booking] Resend is not configured — missing RESEND_API_KEY, BOOKING_SENDER_EMAIL or BOOKING_RECEIVER_EMAIL')
    return { ok: false, reason: 'not_configured' }
  }
  const { resend, from, to } = config

  // Send business notification email
  const op = operatorEmail(booking)
  const operatorResult = await resend.emails.send(
    { from, to, replyTo: booking.email, subject: op.subject, html: op.html, text: op.text },
    { idempotencyKey: `operator-${idempotencyKey}` },
  )
  if (operatorResult.error) {
    console.error('[booking] Business email failed:', operatorResult.error.name, operatorResult.error.message)
    return { ok: false, reason: 'business_failed' }
  }
  console.log('[booking] Business email sent successfully to:', to)

  // Send customer confirmation email
  const cust = customerEmail(booking)
  const customerResult = await resend.emails.send(
    { from, to: booking.email, replyTo: to, subject: cust.subject, html: cust.html, text: cust.text },
    { idempotencyKey: `customer-${idempotencyKey}` },
  )
  if (customerResult.error) {
    console.error('[booking] Customer email failed:', customerResult.error.name, customerResult.error.message, 'recipient:', booking.email)
    return { ok: true, businessSent: true, customerSent: false, customerEmail: booking.email }
  }
  console.log('[booking] Customer email sent successfully to:', booking.email)
  return { ok: true, businessSent: true, customerSent: true, customerEmail: booking.email }
}
