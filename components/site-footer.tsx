import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { company } from '@/data/company'
import { getDestinationName } from '@/data/destinations'
import { routes } from '@/data/routes'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-3 md:col-span-1">
          <p className="font-heading text-lg font-bold">{company.name}</p>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            {company.slogan}. Daily coach services across Nairobi, Nyanza and Western Kenya.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Routes</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {routes.map((r) => (
              <li key={r.id}>
                <Link href={`/routes/${r.slug}`} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {getDestinationName(r.originId)} to {getDestinationName(r.destinationId)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Company</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {[
              ['/services', 'Services'],
              ['/about', 'About us'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact'],
              ['/terms', 'Booking terms'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Get in touch</h2>
          <ul className="flex flex-col gap-2 text-sm text-ink-foreground/80">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-ink-foreground">
                  <Phone className="size-4" aria-hidden="true" />
                  {p.display}
                </a>
              </li>
            ))}
            {company.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-ink-foreground"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-ink-foreground">
                <Mail className="size-4" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              {company.headOffice}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-foreground/60">
          {'© '}
          {new Date().getFullYear()} {company.name}. Payments are made by M-Pesa only after the operator confirms your
          booking.
        </p>
      </div>
    </footer>
  )
}
