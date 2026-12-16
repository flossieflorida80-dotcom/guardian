'use client'

import { cn } from '@/lib/utils'

export function SeatMap({
  rows,
  unavailable,
  selected,
  max,
  onToggle,
}: {
  rows: (string | null)[][]
  unavailable: string[]
  selected: string[]
  max: number
  onToggle: (seat: string) => void
}) {
  const blocked = new Set(unavailable)
  const full = selected.length >= max

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-xs rounded-t-[2rem] rounded-b-xl border-2 border-border bg-card p-4">
        <div className="mb-4 flex items-center justify-between border-b border-dashed pb-3 text-xs font-medium text-muted-foreground">
          <span>Front</span>
          <span className="rounded border px-2 py-0.5">Driver</span>
        </div>
        <div role="group" aria-label="Seat plan" className="flex flex-col gap-2">
          {rows.map((row, ri) => (
            <div key={ri} className="grid grid-cols-5 gap-2">
              {row.map((seat, ci) => {
                if (!seat) return <span key={`aisle-${ri}-${ci}`} aria-hidden="true" />
                const isBlocked = blocked.has(seat)
                const isSelected = selected.includes(seat)
                const disabled = isBlocked || (full && !isSelected)
                return (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => onToggle(seat)}
                    disabled={disabled}
                    aria-pressed={isSelected}
                    aria-label={`Seat ${seat}${isBlocked ? ', taken' : isSelected ? ', selected' : ''}`}
                    className={cn(
                      'flex aspect-square items-center justify-center rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected && 'border-primary bg-primary text-primary-foreground',
                      isBlocked && 'cursor-not-allowed border-transparent bg-muted text-muted-foreground line-through',
                      !isSelected && !isBlocked && 'bg-background hover:border-primary hover:bg-secondary',
                      disabled && !isBlocked && 'opacity-50',
                    )}
                  >
                    {seat}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
      <ul className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
        <li className="flex items-center gap-2"><span className="size-3 rounded-sm border bg-background" aria-hidden="true" />Available</li>
        <li className="flex items-center gap-2"><span className="size-3 rounded-sm bg-primary" aria-hidden="true" />Selected</li>
        <li className="flex items-center gap-2"><span className="size-3 rounded-sm bg-muted" aria-hidden="true" />Taken</li>
      </ul>
    </div>
  )
}
