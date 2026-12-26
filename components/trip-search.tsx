'use client'

import { ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { MAX_PASSENGERS_PER_BOOKING } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute, getDestinationsFromOrigin, getOriginIds, routes } from '@/data/routes'
import { addDays, MAX_ADVANCE_DAYS, todayInNairobi } from '@/lib/date-utils'

const fieldClass =
  'w-full rounded-lg border border-input bg-card px-3 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function TripSearch({
  initial,
}: {
  initial?: { from?: string; to?: string; date?: string; passengers?: number }
}) {
  const router = useRouter()
  const today = todayInNairobi()
  const [from, setFrom] = useState(initial?.from ?? '')
  const [to, setTo] = useState(initial?.to ?? '')
  const [date, setDate] = useState(initial?.date ?? today)
  const [passengers, setPassengers] = useState(initial?.passengers ?? 1)
  const [error, setError] = useState<string | null>(null)

  const destinationOptions = from ? getDestinationsFromOrigin(from).filter((id) => id !== from) : []

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!from) return setError('Choose where you are travelling from.')
    if (!to) return setError('Choose where you are travelling to.')
    if (from === to) return setError('Origin and destination cannot be the same.')
    if (!findRoute(from, to)) return setError('We do not currently list a service on that route. Call us to check.')
    if (!date || date < today) return setError('Choose a travel date from today onwards.')
    setError(null)
    const params = new URLSearchParams({ from, to, date, passengers: String(passengers) })
    router.push(`/book?${params.toString()}`)
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Find a bus" className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-from" className="text-sm font-medium">
            Travelling From
          </label>
          <select
            id="search-from"
            className={fieldClass}
            value={from}
            onChange={(e) => {
              setFrom(e.target.value)
              setTo('')
            }}
          >
            <option value="">Select departure town</option>
            {getOriginIds().map((id) => (
              <option key={id} value={id}>
                {getDestinationName(id)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-to" className="text-sm font-medium">
            Travelling To
          </label>
          <select id="search-to" className={fieldClass} value={to} onChange={(e) => setTo(e.target.value)} disabled={!from}>
            <option value="">{!from ? 'Select departure first' : 'Select destination'}</option>
            {destinationOptions.map((id) => (
              <option key={id} value={id}>
                {getDestinationName(id)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-date" className="text-sm font-medium">
            Travel date
          </label>
          <input
            id="search-date"
            type="date"
            className={fieldClass}
            min={today}
            max={addDays(today, MAX_ADVANCE_DAYS)}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-passengers" className="text-sm font-medium">
            Passengers
          </label>
          <select
            id="search-passengers"
            className={fieldClass}
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
          >
            {Array.from({ length: MAX_PASSENGERS_PER_BOOKING }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'passenger' : 'passengers'}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 self-stretch rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:self-end"
      >
        Find departures
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </form>
  )
}
