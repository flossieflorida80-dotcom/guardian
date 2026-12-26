import { AirVent, Armchair, ShieldCheck, Users } from 'lucide-react'
import Image from 'next/image'

export function LuxuryFeatures() {
  const features = [
    {
      icon: Armchair,
      title: 'Comfortable Seating',
      description: 'Spacious, ergonomic seats designed for long-distance comfort. Recline and relax during your journey.',
    },
    {
      icon: AirVent,
      title: 'Air-Conditioned Travel',
      description: 'Climate-controlled luxury coaches ensuring a pleasant journey regardless of the weather outside.',
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Reliable',
      description: 'Well-maintained fleet with professional drivers. Your safety is our top priority.',
    },
    {
      icon: Users,
      title: 'Professional Service',
      description: 'Trained staff committed to providing exceptional customer service throughout your journey.',
    },
  ]

  return (
    <section aria-labelledby="luxury-heading" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Luxury Travel</p>
          <h2 id="luxury-heading" className="text-3xl font-bold text-balance">
            TRAVEL IN COMFORT. TRAVEL IN STYLE.
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Experience premium coach travel with The Guardian Coach. Our luxury fleet offers the perfect blend of comfort, safety, and professional service for your journey across Kenya.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div key={feature.title} className="flex flex-col gap-4 rounded-xl border bg-card p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-bold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-12 rounded-2xl border bg-card overflow-hidden">
        <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
          <Image
            src="/images/hero-coach.png"
            alt="The Guardian Coach luxury bus"
            fill
            sizes="(min-width: 768px) 100vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2">THE GUARDIAN COACH – LUXURY BUS TRAVEL</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Our luxury coaches feature modern amenities, comfortable seating, and professional service to ensure your journey is as enjoyable as your destination. Book your seat today and experience the difference.
          </p>
        </div>
      </div>
    </section>
  )
}
