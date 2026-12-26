import { z } from 'zod'
import { MAX_PASSENGERS_PER_BOOKING } from '@/data/company'
import { isValidKenyanPhone } from '@/lib/phone-validation'

const phoneField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(20, `${label} is too long`)
    .refine(isValidKenyanPhone, 'Use a Kenyan number, e.g. 0712 345 678 or +254 712 345 678')

export const passengerDetailsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Enter your full name')
    .max(80, 'Name is too long')
    .regex(/^[\p{L}][\p{L}\s.'-]*$/u, 'Use letters, spaces, apostrophes or hyphens only'),
  phone: phoneField('Phone number'),
  email: z.string().trim().max(120, 'Email is too long').pipe(z.email('Enter a valid email address')),
  mpesaPhone: phoneField('M-Pesa number'),
})

export type PassengerDetails = z.infer<typeof passengerDetailsSchema>

export const bookingRequestSchema = passengerDetailsSchema.extend({
  routeId: z.string().min(1).max(20),
  scheduleId: z.string().min(1).max(40),
  travelDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  passengers: z.number().int().min(1).max(MAX_PASSENGERS_PER_BOOKING),
  seats: z.array(z.string().regex(/^\d{1,2}$/)).min(1).max(MAX_PASSENGERS_PER_BOOKING),
  acceptTerms: z.literal(true),
  idempotencyKey: z.uuid(),
  startedAt: z.number().int().positive(),
  company: z.string().max(0).optional(),
})

export type BookingRequest = z.infer<typeof bookingRequestSchema>

export interface ConfirmedBooking {
  reference: string
  fullName: string
  phone: string
  email: string
  mpesaPhone: string
  origin: string
  destination: string
  travelDate: string
  departureTime: string | null
  arrivalTime: string | null
  passengers: number
  seats: string[]
  farePerPassenger: number | null
  totalKes: number | null
  fareStatus: string
  paymentStatus: 'PENDING PAYMENT'
  submittedDate: string
  submittedTime: string
}

/** Strips control characters and collapses whitespace. HTML escaping happens at render time. */
export function cleanText(value: string): string {
  return value
    .normalize('NFKC')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028\u2029]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
