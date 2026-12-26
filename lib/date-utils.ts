import { TIMEZONE } from '@/data/company'

export const MAX_ADVANCE_DAYS = 365

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

export function todayInNairobi(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d + days))
  return date.toISOString().slice(0, 10)
}

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
}

export function isBookableDate(value: string, now: Date = new Date()): boolean {
  if (!isValidIsoDate(value)) return false
  const today = todayInNairobi(now)
  return value >= today && value <= addDays(today, MAX_ADVANCE_DAYS)
}

export function formatTravelDate(isoDate: string): string {
  if (!isValidIsoDate(isoDate)) return isoDate
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat('en-KE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)))
}

export function formatTime(time: string | null): string {
  if (!time) return 'To be confirmed'
  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'pm' : 'am'
  const hours12 = hours % 12 || 12
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`
}

export function formatDuration(minutes: number | null): string {
  if (minutes == null) return 'Not published'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}h ${m}m` : `${h}h`
}

export function formatSubmission(now: Date = new Date()) {
  const date = new Intl.DateTimeFormat('en-KE', {
    timeZone: TIMEZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now)
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)
  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'pm' : 'am'
  const hours12 = hours % 12 || 12
  return { date, time: `${hours12}:${minutes.toString().padStart(2, '0')} ${period}` }
}
