import { ExternalLink as Facebook, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Call, email or visit The Guardian Coach at Railways, Nairobi.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Talk to our booking team" intro="Call for bookings, parcels, group quotes or to check a route not listed online." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-6">
          <Phone className="size-6 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold">Phone</h2>
          <ul className="flex flex-col gap-2">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="font-medium text-primary hover:underline">{p.display}</a>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-6">
          <Mail className="size-6 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold">Email</h2>
          <a href={`mailto:${company.email}`} className="font-medium text-primary hover:underline">{company.email}</a>
          <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm font-medium hover:underline">
            <Facebook className="size-4" aria-hidden="true" /> Facebook
          </a>
          {company.whatsapp && (
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          )}
        </section>
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-6">
          <MapPin className="size-6 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold">Head office</h2>
          <p>{company.headOffice}</p>
        </section>
      </div>
    </>
  )
}
