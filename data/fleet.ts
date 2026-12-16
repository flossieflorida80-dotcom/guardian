import type { SeatLayout } from '@/types/transport'

function buildExecutiveLayout(): (string | null)[][] {
  const rows: (string | null)[][] = []
  let seat = 1
  for (let r = 0; r < 11; r++) {
    rows.push([String(seat), String(seat + 1), null, String(seat + 2), String(seat + 3)])
    seat += 4
  }
  rows.push([String(seat), String(seat + 1), String(seat + 2), String(seat + 3), String(seat + 4)])
  return rows
}

/**
 * The operator does not publish seat plans. This is a standard 2+2 executive coach plan
 * used for seat preference only; the final allocation is confirmed by the operator.
 */
export const seatLayouts: SeatLayout[] = [
  {
    id: 'executive-2x2-49',
    name: 'Executive coach · 2+2 seating',
    rows: buildExecutiveLayout(),
    status: 'indicative',
  },
]

export function getSeatLayout(id: string) {
  return seatLayouts.find((l) => l.id === id)
}

export function getAllSeatNumbers(id: string) {
  return (getSeatLayout(id)?.rows.flat().filter(Boolean) ?? []) as string[]
}
