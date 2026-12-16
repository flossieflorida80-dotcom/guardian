import Link from 'next/link'
import { services } from '@/data/services'

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="services-heading" className="text-3xl font-bold text-balance">
          More than passenger travel
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.id} className="flex flex-col gap-3 rounded-xl border border-primary-foreground/15 p-6">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80">{s.summary}</p>
              <Link
                href={`/services#${s.id}`}
                className="mt-auto text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Learn more<span className="sr-only"> about {s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
