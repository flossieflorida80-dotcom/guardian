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
  const subject = `Guardian Coach – Booking Received – ${b.reference}`
  const phones = company.phones.map((p) => p.display).join(' / ')
  const intro = `Dear ${escapeHtml(b.fullName.split(' ')[0])}, thank you for choosing The Guardian Coach. We have successfully received your bus booking request.`
  const paymentNotice = `
<div style="margin:16px 0;padding:12px;background:#fff3cd;border:1px solid #ffc107;border-radius:8px">
<p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#856404">IMPORTANT PAYMENT INFORMATION</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#856404">Your booking will only be approved after payment has been successfully completed and verified. Our support team will send you the applicable payment instructions, or you may receive a payment prompt on your registered phone number where available. Please complete the payment to secure your booking.</p>
</div>`
  const html = shell(
    'Booking Received',
    intro,
    `<table style="width:100%;border-collapse:collapse">${table(b)}</table>
${paymentNotice}
<p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Your ticket is attached or available through the booking download link. Please remember that it is only applicable for travel after full payment has been confirmed.</p>
<p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Questions? Call ${escapeHtml(phones)} or reply to ${escapeHtml(company.email)}. Quote your reference ${escapeHtml(b.reference)}.</p>
<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Thank you for travelling with The Guardian Coach.</p>
<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Kind regards,<br>The Guardian Coach Customer Support Team.</p>`,
  )
  const text = [
    `Guardian Coach – Booking Received – ${b.reference}`,
    '',
    intro,
    '',
    'IMPORTANT PAYMENT INFORMATION',
    'Your booking will only be approved after payment has been successfully completed and verified.',
    'Our support team will send you the applicable payment instructions, or you may receive a payment prompt on your registered phone number where available.',
    'Please complete the payment to secure your booking.',
    '',
    ...rows(b).map(([k, v]) => `${k}: ${v}`),
    '',
    'Your ticket is attached or available through the booking download link. Please remember that it is only applicable for travel after full payment has been confirmed.',
    '',
    `Questions? Call ${phones} or email ${company.email}.`,
    '',
    'Thank you for travelling with The Guardian Coach.',
    'Kind regards,',
    'The Guardian Coach Customer Support Team.',
  ].join('\n')
  return { subject, html, text }
}
