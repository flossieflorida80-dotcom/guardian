import Image from 'next/image'
import { Phone } from 'lucide-react'
import { TripSearch } from '@/components/trip-search'
import { company } from '@/data/company'

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <Image
        src="/images/hero-coach.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-16 pb-12 md:pt-24 text-center">
        <div className="flex max-w-2xl flex-col gap-4 items-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Daily Services</p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-6xl">
            Travel across Kenya. Your seat, booked in minutes.
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-ink-foreground/85">
            Pick your departure town, choose your destination, select your seat and pay by M-Pesa once we confirm. {company.name} —{' '}
            {company.slogan.toLowerCase()}.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-card text-card-foreground shadow-2xl">
          <div className="flex items-center justify-between border-b border-dashed border-border bg-secondary px-5 py-3">
            <h2 className="font-heading text-base font-bold text-secondary-foreground">Book your ticket</h2>
            <span className="text-xs font-medium text-muted-foreground">One-way · Times in EAT</span>
          </div>
          <div className="p-5">
            <TripSearch />
          </div>
          <span aria-hidden="true" className="absolute top-11 -left-3 size-6 rounded-full bg-ink" />
          <span aria-hidden="true" className="absolute top-11 -right-3 size-6 rounded-full bg-ink" />
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-foreground/80 justify-center">
          {company.amenities.map((a) => (
            <li key={a} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {a}
            </li>
          ))}
        </ul>

        <a
          href={`tel:${company.bookingLine.tel}`}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground hover:bg-accent/90"
        >
          <Phone className="size-5" aria-hidden="true" />
          Call {company.bookingLine.display}
        </a>
      </div>
    </section>
  )
}
