import { getFare } from '@/data/fares'

export function formatKes(amount: number | null): string {
  if (amount == null) return 'On confirmation'
  return `KES ${amount.toLocaleString('en-KE', { maximumFractionDigits: 0 })}`
}

/** Integer-only shilling arithmetic. Returns null when the fare is not published. */
export function calculateTotalKes(farePerPassenger: number | null, passengers: number): number | null {
  if (farePerPassenger == null) return null
  if (!Number.isSafeInteger(farePerPassenger) || !Number.isSafeInteger(passengers)) return null
  if (farePerPassenger < 0 || passengers < 1) return null
  return farePerPassenger * passengers
}

export function quoteForRoute(routeId: string, passengers: number) {
  const fare = getFare(routeId)
  const perPassenger = fare?.oneWayKes ?? null
  return {
    perPassenger,
    total: calculateTotalKes(perPassenger, passengers),
    status: fare?.status ?? 'unpublished',
  } as const
}
