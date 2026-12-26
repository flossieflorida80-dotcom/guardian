'use client'

import { ArrowRight, ChevronDown, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { MAX_PASSENGERS_PER_BOOKING } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { findRoute, getDestinationsFromOrigin, getOriginIds, routes } from '@/data/routes'
import { addDays, MAX_ADVANCE_DAYS, todayInNairobi } from '@/lib/date-utils'
import { cn } from '@/lib/utils'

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
  const [fromDropdownOpen, setFromDropdownOpen] = useState(false)
  const [toDropdownOpen, setToDropdownOpen] = useState(false)
  const [fromSearch, setFromSearch] = useState('')
  const [toSearch, setToSearch] = useState('')
  const fromDropdownRef = useRef<HTMLDivElement>(null)
  const toDropdownRef = useRef<HTMLDivElement>(null)

  const destinationOptions = from ? getDestinationsFromOrigin(from).filter((id) => id !== from) : []
  const allDestinations = getOriginIds()

  const filteredFromOptions = allDestinations.filter(id => 
    getDestinationName(id).toLowerCase().includes(fromSearch.toLowerCase())
  )
  
  const filteredToOptions = destinationOptions.filter(id => 
    getDestinationName(id).toLowerCase().includes(toSearch.toLowerCase())
  )

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fromDropdownRef.current && !fromDropdownRef.current.contains(event.target as Node)) {
        setFromDropdownOpen(false)
      }
      if (toDropdownRef.current && !toDropdownRef.current.contains(event.target as Node)) {
        setToDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!from) return setError('Choose where you are travelling from.')
    if (!to) return setError('Choose where you are travelling to.')
    if (from === to) return setError('Origin and destination cannot be the same.')
    if (!findRoute(from, to)) return setError('We do not currently list a service on that route. Call us to check.')
    if (!date || date < today) return setError('Choose a travel date from today onwards.')
    setError(null)
    const params = new URLSearchParams({ from, to, date, passengers: String(passengers) })
    router.push(`/book/departure?${params.toString()}`)
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Find a bus" className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-from" className="text-sm font-medium">
            Travelling From
          </label>
          <div className="relative">
            <button
              type="button"
              id="search-from"
              className={cn(
                'w-full rounded-lg border border-input bg-card px-3 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-left flex items-center justify-between',
                fromDropdownOpen && 'ring-2 ring-ring'
              )}
              onClick={() => setFromDropdownOpen(!fromDropdownOpen)}
            >
              <span>{from ? getDestinationName(from) : 'Select departure town'}</span>
              <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
            </button>
            {fromDropdownOpen && (
              <div 
                ref={fromDropdownRef}
                className="absolute top-full left-0 right-0 z-50 mt-1 rounded-lg border bg-card shadow-lg max-h-60 overflow-y-auto"
              >
                <div className="sticky top-0 bg-card border-b p-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                    <input
                      type="text"
                      placeholder="Search departure..."
                      className="w-full pl-8 pr-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      value={fromSearch}
                      onChange={(e) => setFromSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                {filteredFromOptions.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">No destinations found</div>
                ) : (
                  filteredFromOptions.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                      onClick={() => {
                        setFrom(id)
                        setTo('')
                        setFromDropdownOpen(false)
                        setFromSearch('')
                      }}
                    >
                      {getDestinationName(id)}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-to" className="text-sm font-medium">
            Travelling To
          </label>
          <div className="relative">
            <button
              type="button"
              id="search-to"
              className={cn(
                'w-full rounded-lg border border-input bg-card px-3 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-left flex items-center justify-between',
                toDropdownOpen && 'ring-2 ring-ring'
              )}
              onClick={() => setToDropdownOpen(!toDropdownOpen)}
              disabled={!from}
            >
              <span>{to ? getDestinationName(to) : (from ? 'Select destination' : 'Select departure first')}</span>
              <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
            </button>
            {toDropdownOpen && from && (
              <div 
                ref={toDropdownRef}
                className="absolute top-full left-0 right-0 z-50 mt-1 rounded-lg border bg-card shadow-lg max-h-60 overflow-y-auto"
              >
                <div className="sticky top-0 bg-card border-b p-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                    <input
                      type="text"
                      placeholder="Search destination..."
                      className="w-full pl-8 pr-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      value={toSearch}
                      onChange={(e) => setToSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                {filteredToOptions.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">
                    {from ? `No destinations available from ${getDestinationName(from)}` : 'Select departure first'}
                  </div>
                ) : (
                  filteredToOptions.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                      onClick={() => {
                        setTo(id)
                        setToDropdownOpen(false)
                        setToSearch('')
                      }}
                    >
                      {getDestinationName(id)}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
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
