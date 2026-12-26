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
  | { ok: true; customerNotified: boolean }
  | { ok: false; reason: 'not_configured' | 'send_failed' }

export async function sendBookingEmails(
  booking: ConfirmedBooking,
  idempotencyKey: string,
): Promise<SendResult> {
  const config = getConfig()
  if (!config) {
    console.error('[booking] Resend is not configured — missing RESEND_API_KEY, RESEND_FROM_EMAIL or BOOKING_RECEIVER_EMAIL')
    return { ok: false, reason: 'not_configured' }
  }
  const { resend, from, to } = config

  const op = operatorEmail(booking)
  const operatorResult = await resend.emails.send(
    { from, to, replyTo: booking.email, subject: op.subject, html: op.html, text: op.text },
    { idempotencyKey: `operator-${idempotencyKey}` },
  )
  if (operatorResult.error) {
    console.error('[booking] Operator email failed:', operatorResult.error.name, operatorResult.error.message)
    return { ok: false, reason: 'send_failed' }
  }

  const cust = customerEmail(booking)
  const customerResult = await resend.emails.send(
    { from, to: booking.email, replyTo: to, subject: cust.subject, html: cust.html, text: cust.text },
    { idempotencyKey: `customer-${idempotencyKey}` },
  )
  if (customerResult.error) {
    console.warn('[booking] Customer acknowledgement failed:', customerResult.error.name, customerResult.error.message)
  }
  return { ok: true, customerNotified: !customerResult.error }
}
