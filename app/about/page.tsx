import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'The Guardian Coach — safe, comfortable and reliable coach travel across Kenya.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={company.slogan} />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 md:grid-cols-2">
        <div className="flex flex-col gap-5 leading-relaxed">
          <p>
            {company.name} provides safe, comfortable and reliable passenger transport from Nairobi to the Nyanza and
            Western regions. We operate daily services on major routes including Nairobi to Kisumu, Kisii and Busia.
          </p>
          <p className="text-muted-foreground">
            Our modern coaches come with {company.amenities.join(', ').toLowerCase()}, and our professional crews put
            your safety and punctuality first. Beyond passenger travel we carry parcels between our offices and organise
            group and corporate trips.
          </p>
          <dl className="grid grid-cols-2 gap-4 rounded-xl border bg-card p-5 text-sm">
            <div>
              <dt className="text-muted-foreground">Head office</dt>
              <dd className="font-semibold">{company.headOffice}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Bookings</dt>
              <dd className="font-semibold">{company.bookingLine.display}</dd>
            </div>
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src="/images/service-passenger.png" alt="Passengers seated inside a Guardian Coach bus" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </>
  )
}
