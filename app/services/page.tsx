import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { services } from '@/data/services'
import { linkButton } from '@/lib/link-styles'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Passenger transport, parcel delivery and group & corporate travel with The Guardian Coach.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Travel, parcels and group trips" />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="grid scroll-mt-24 items-center gap-8 md:grid-cols-2">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? 'md:order-2' : ''}`}>
              <Image src={s.image} alt={s.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-4">
              <h2 id={`${s.id}-h`} className="text-3xl font-bold">{s.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{s.summary}</p>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed">
                {s.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
              {s.cta.href.startsWith('/') ? (
                <Link href={s.cta.href} className={linkButton('primary', 'self-start')}>{s.cta.label}</Link>
              ) : (
                <a href={s.cta.href} className={linkButton('primary', 'self-start')}>{s.cta.label}</a>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
