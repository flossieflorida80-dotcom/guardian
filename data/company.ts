export const company = {
  name: 'The Guardian Coach',
  shortName: 'Guardian Coach',
  slogan: 'The Best Ahead of the Rest',
  headOffice: 'Railways, Nairobi',
  email: 'info@theguardiancoach.com',
  phones: [
    { display: '0735 242 920', tel: '+254735242920' },
  ],
  bookingLine: { display: '0735 242 920', tel: '+254735242920' },
  /** WhatsApp number for customer support */
  whatsapp: '254735242920',
  facebook: 'https://www.facebook.com/theguardiancoachLTD/',
  amenities: ['Daily services across Kenya', 'Comfortable executive coaches', 'Professional customer service', 'Safe and reliable travel'],
} as const

export const MAX_PASSENGERS_PER_BOOKING = 8
export const TIMEZONE = 'Africa/Nairobi'
