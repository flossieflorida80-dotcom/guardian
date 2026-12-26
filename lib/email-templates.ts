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
    ['Customer Name', b.fullName],
    ['Phone number', formatKenyanPhone(b.phone)],
    ['Email', b.email],
    ['M-Pesa number', formatKenyanPhone(b.mpesaPhone)],
    ['Travelling From', b.origin],
    ['Travelling To', b.destination],
    ['Travel Date', formatTravelDate(b.travelDate)],
    ['Departure Time', formatTime(b.departureTime)],
    ['Bus Class', 'Luxury Coach'],
    ['Seat Number(s)', b.seats.join(', ')],
    ['Number of Passengers', String(b.passengers)],
    ['Fare Per Passenger', formatKes(b.farePerPassenger) + fareNote],
    ['Total Amount', formatKes(b.totalKes) + fareNote],
    ['Payment Status', b.paymentStatus],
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
  const subject = `Guardian Coach – Booking Received Successfully – ${b.reference}`
  const phones = company.phones.map((p) => p.display).join(' / ')
  const intro = `Dear ${escapeHtml(b.fullName)}, thank you for choosing The Guardian Coach. We are pleased to confirm that we have successfully received your booking application.`
  const paymentNotice = `
<div style="margin:16px 0;padding:12px;background:#fff3cd;border:1px solid #ffc107;border-radius:8px">
<p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#856404">IMPORTANT PAYMENT INFORMATION</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#856404">Your booking will only be approved after full payment has been successfully completed and verified by The Guardian Coach. Our support team will send you the applicable payment instructions, or you may receive a payment prompt on your registered phone number where available. Please complete payment to secure your booking.</p>
</div>`
  const html = shell(
    'BOOKING RECEIVED SUCCESSFULLY!',
    intro,
    `<h2 style="margin:20px 0 10px;font-size:18px;color:#0e1b2c">YOUR BOOKING DETAILS</h2>
<table style="width:100%;border-collapse:collapse;margin-bottom:20px">${table(b)}</table>
${paymentNotice}
<h2 style="margin:20px 0 10px;font-size:18px;color:#0e1b2c">YOUR TICKET</h2>
<p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#4a5668">Your booking ticket is available for download. Please remember that the ticket is only applicable for travel after full payment has been completed and verified.</p>
<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#4a5668">THIS TICKET IS ONLY APPLICABLE AFTER FULL PAYMENT HAS BEEN COMPLETED AND VERIFIED.</p>
<p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:#4a5668">For assistance, contact our customer service team: ${escapeHtml(phones)}</p>
<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Thank you for choosing The Guardian Coach.</p>
<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#4a5668">Kind regards,<br>The Guardian Coach Customer Support Team.</p>`,
  )
  const text = [
    `Guardian Coach – Booking Received Successfully – ${b.reference}`,
    '',
    intro,
    '',
    'YOUR BOOKING DETAILS',
    ...rows(b).map(([k, v]) => `${k}: ${v}`),
    '',
    'IMPORTANT PAYMENT INFORMATION',
    'Your booking will only be approved after full payment has been successfully completed and verified by The Guardian Coach.',
    'Our support team will send you the applicable payment instructions, or you may receive a payment prompt on your registered phone number where available.',
    'Please complete payment to secure your booking.',
    '',
    'YOUR TICKET',
    'Your booking ticket is available for download.',
    'Please remember that the ticket is only applicable for travel after full payment has been completed and verified.',
    'THIS TICKET IS ONLY APPLICABLE AFTER FULL PAYMENT HAS BEEN COMPLETED AND VERIFIED.',
    '',
    `For assistance, contact our customer service team: ${phones}`,
    '',
    'Thank you for choosing The Guardian Coach.',
    'Kind regards,',
    'The Guardian Coach Customer Support Team.',
  ].join('\n')
  return { subject, html, text }
}
