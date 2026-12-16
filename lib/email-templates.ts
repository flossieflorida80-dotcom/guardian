import { company } from '@/data/company'
import { formatTime, formatTravelDate } from '@/lib/date-utils'
import { formatKenyanPhone } from '@/lib/phone-validation'
import { formatKes } from '@/lib/pricing'
import type { ConfirmedBooking } from '@/lib/validation'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function rows(b: ConfirmedBooking): [string, string][] {
  const fareNote = b.fareStatus === 'official' ? '' : ' (indicative — confirm with customer)'
  return [
    ['Booking reference', b.reference],
    ['Full name', b.fullName],
    ['Phone number', formatKenyanPhone(b.phone)],
    ['Email', b.email],
    ['M-Pesa number', formatKenyanPhone(b.mpesaPhone)],
    ['Route', `${b.origin} → ${b.destination}`],
    ['Travel date', formatTravelDate(b.travelDate)],
    ['Departure time', formatTime(b.departureTime)],
    ['Arrival time', formatTime(b.arrivalTime)],
    ['Passengers', String(b.passengers)],
    ['Preferred seats', b.seats.join(', ')],
    ['Fare per passenger', formatKes(b.farePerPassenger) + fareNote],
    ['Total amount', formatKes(b.totalKes) + fareNote],
    ['Payment method', 'M-Pesa'],
    ['Payment status', b.paymentStatus],
    ['Submitted', `${b.submittedDate}, ${b.submittedTime}`],
  ]
}

function table(b: ConfirmedBooking) {
  return rows(b)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #d9dee6;color:#4a5668;font-size:14px;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #d9dee6;color:#0e1b2c;font-size:14px;font-weight:600">${escapeHtml(v)}</td></tr>`,
    )
    .join('')
}

function shell(title: string, intro: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f5f6f8;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
<div style="background:#12355b;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0">
<div style="font-size:18px;font-weight:700">${escapeHtml(company.name)}</div>
<div style="font-size:13px;color:#f2a900">${escapeHtml(company.slogan)}</div></div>
<div style="background:#ffffff;padding:24px;border-radius:0 0 12px 12px">
<h1 style="margin:0 0 8px;font-size:20px;color:#0e1b2c">${escapeHtml(title)}</h1>
<p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#4a5668">${intro}</p>
${body}
</div></div></body></html>`
}

export function operatorEmail(b: ConfirmedBooking) {
  const subject = `New Booking: ${b.origin} to ${b.destination} – ${b.reference}`
  const html = shell(
    'New booking request',
    'A customer has submitted a booking. Confirm availability and the fare, then initiate the M-Pesa payment prompt to the M-Pesa number below.',
    `<table style="width:100%;border-collapse:collapse">${table(b)}</table>`,
  )
  const text = [
    'New booking request',
    '',
    ...rows(b).map(([k, v]) => `${k}: ${v}`),
  ].join('\n')
  return { subject, html, text }
}

export function customerEmail(b: ConfirmedBooking) {
  const subject = `We received your booking – ${b.reference}`
  const phones = company.phones.map((p) => p.display).join(' / ')
  const intro = `Hi ${escapeHtml(b.fullName.split(' ')[0])}, thank you for choosing ${escapeHtml(company.name)}. Your booking request has been received and is <strong>PENDING</strong>. Please wait for the M-Pesa payment prompt on <strong>${escapeHtml(formatKenyanPhone(b.mpesaPhone))}</strong>. Your seat is secured only after payment is confirmed.`
  const html = shell(
    'Booking request received',
    intro,
    `<table style="width:100%;border-collapse:collapse">${table(b)}</table>
<p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Questions? Call ${escapeHtml(phones)} or reply to ${escapeHtml(company.email)}. Quote your reference ${escapeHtml(b.reference)}.</p>`,
  )
  const text = [
    `Booking request received – ${b.reference}`,
    '',
    'Your booking is PENDING. Wait for the M-Pesa payment prompt. Your seat is secured only after payment is confirmed.',
    '',
    ...rows(b).map(([k, v]) => `${k}: ${v}`),
    '',
    `Questions? Call ${phones} or email ${company.email}.`,
  ].join('\n')
  return { subject, html, text }
}
