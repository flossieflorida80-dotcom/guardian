export type Region = 'Nairobi' | 'Nyanza' | 'Western' | 'Rift Valley' | 'Coastal' | 'International'

/**
 * official     — published on theguardiancoach.com
 * indicative   — found only on third-party listings; must be confirmed by the operator
 * unpublished  — not available publicly; requires operator confirmation
 */
export type VerificationStatus = 'official' | 'indicative' | 'unpublished'

export interface Destination {
  id: string
  name: string
  county: string
  region: Region
  summary: string
  image?: string
}

export interface BusRoute {
  id: string
  slug: string
  originId: string
  destinationId: string
  region: Region
  intermediateStops: string[] | null
  operatingDays: string
  operatingDaysStatus: VerificationStatus
  status: 'active' | 'suspended'
  routeStatus: VerificationStatus
  routeSource: string
  reverseServiceConfirmed: boolean
}

export interface Schedule {
  id: string
  routeId: string
  departureTime: string | null
  departureStatus: VerificationStatus
  arrivalTime: string | null
  durationMinutes: number | null
  vehicleType: string
  seatLayoutId: string
  unavailableSeats: string[]
  source: string
}

export interface Fare {
  routeId: string
  oneWayKes: number | null
  status: VerificationStatus
  passengerCategories: string[] | null
  discounts: string | null
  source: string
}

export interface SeatLayout {
  id: string
  name: string
  rows: (string | null)[][]
  status: VerificationStatus
}
