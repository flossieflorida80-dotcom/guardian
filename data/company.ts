export const company = {
  name: 'The Guardian Coach',
  shortName: 'Guardian Coach',
  slogan: 'The Best Ahead of the Rest',
  headOffice: 'Railways, Nairobi',
  email: 'info@theguardiancoach.com',
  phones: [
    { display: '0722 221 290', tel: '+254722221290' },
    { display: '0726 511 628', tel: '+254726511628' },
    { display: '0111 056 560', tel: '+254111056560' },
  ],
  bookingLine: { display: '0111 056 560', tel: '+254111056560' },
  /** No WhatsApp number is published by the operator. Add one here once authorised. */
  whatsapp: null as string | null,
  facebook: 'https://www.facebook.com/theguardiancoachLTD/',
  amenities: ['Daily services across Kenya', 'Comfortable executive coaches', 'Professional customer service', 'Safe and reliable travel'],
} as const

export const MAX_PASSENGERS_PER_BOOKING = 8
export const TIMEZONE = 'Africa/Nairobi'
