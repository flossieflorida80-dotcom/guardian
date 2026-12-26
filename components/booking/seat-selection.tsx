'use client'

import { SeatMap } from '@/components/booking/seat-map'
import { getSeatLayout } from '@/data/fleet'
import { getSchedule } from '@/data/schedules'
import { useState } from 'react'

export function SeatSelection({
  scheduleId,
  passengers,
  onSeatsSelected,
}: {
  scheduleId: string
  passengers: number
  onSeatsSelected: (seats: string[]) => void
}) {
  const schedule = getSchedule(scheduleId)
  const layout = schedule ? getSeatLayout(schedule.seatLayoutId) : null
  const [selected, setSelected] = useState<string[]>([])

  if (!layout) {
    return <div className="text-center text-muted-foreground">Seat layout not found</div>
  }

  const handleToggle = (seat: string) => {
    setSelected((prev) => {
      if (prev.includes(seat)) {
        return prev.filter((s) => s !== seat)
      }
      if (prev.length >= passengers) return prev
      return [...prev, seat]
    })
  }

  const handleContinue = () => {
    if (selected.length === passengers) {
      onSeatsSelected(selected)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <SeatMap
        rows={layout.rows}
        unavailable={schedule?.unavailableSeats || []}
        selected={selected}
        max={passengers}
        onToggle={handleToggle}
      />
      <div className="flex items-center gap-4">
        <p className="text-sm text-muted-foreground">
          {selected.length} of {passengers} seats selected
        </p>
        <button
          onClick={handleContinue}
          disabled={selected.length !== passengers}
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
