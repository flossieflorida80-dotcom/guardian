export interface Service {
  id: string
  title: string
  summary: string
  details: string[]
  image: string
  cta: { label: string; href: string }
}

/** Service copy is drawn from the operator’s published “Our Services” and “About” pages. */
export const services: Service[] = [
  {
    id: 'passenger-transport',
    title: 'Passenger Transport',
    summary:
      'Daily routes across major towns with modern, comfortable buses. Safe, punctual and affordable travel for individuals and groups.',
    details: [
      'Daily services from Nairobi to the Nyanza and Western regions',
      'Executive coaches with reclining seats, charging ports and onboard entertainment',
      'Book online or by phone, then pay by M-Pesa',
    ],
    image: '/images/service-passenger.png',
    cta: { label: 'Book a passenger seat', href: '/booking' },
  },
  {
    id: 'parcel-delivery',
    title: 'Parcel Delivery',
    summary:
      'Fast, secure courier services nationwide, with reliable handling of packages and timely delivery.',
    details: [
      'Send parcels along our passenger network',
      'Careful handling from drop-off to collection',
      'Call our office for parcel rates and drop-off points',
    ],
    image: '/images/service-parcel.png',
    cta: { label: 'Call to send a parcel', href: 'tel:+254111056560' },
  },
  {
    id: 'group-corporate-travel',
    title: 'Group & Corporate Travel',
    summary:
      'Executive coaches available for tours, events and company trips, with spacious seating, professional drivers and flexible booking.',
    details: [
      'Executive coaches and shuttles for corporate travel',
      'School trips, tours and events on request',
      'Charter bookings are confirmed after a custom quote and agreement',
    ],
    image: '/images/service-corporate.png',
    cta: {
      label: 'Email for a group quote',
      href: 'mailto:info@theguardiancoach.com?subject=Group%20%2F%20corporate%20travel%20quote',
    },
  },
]
