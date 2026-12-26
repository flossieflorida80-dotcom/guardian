'use client'

import { Suspense } from 'react'
import { BookingProgress } from '@/components/booking/booking-progress'
import { BookingSuccess } from '@/components/booking/booking-success'
import { PageHeader } from '@/components/page-header'
import { useSearchParams } from 'next/navigation'
import type { ConfirmedBooking } from '@/lib/validation'

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const reference = searchParams.get('reference')
  const businessEmailSent = searchParams.get('businessEmailSent') === 'true'
  const customerEmailSent = searchParams.get('customerEmailSent') === 'true'
  const customerEmailAddress = searchParams.get('customerEmailAddress') || ''

  // Mock booking object for display - in production, this would be fetched from server
  const mockBooking: ConfirmedBooking = {
    reference: reference || 'GUA-XXXXX',
    fullName: 'Customer Name',
    phone: '07XXXXXXXXX',
    email: customerEmailAddress,
    mpesaPhone: '07XXXXXXXXX',
    origin: 'Nairobi',
    destination: 'Kisumu',
    travelDate: new Date().toISOString().split('T')[0],
    departureTime: '07:00',
    arrivalTime: '13:00',
    passengers: 1,
    seats: ['1A'],
    farePerPassenger: 1600,
    totalKes: 1600,
    paymentStatus: 'PENDING PAYMENT',
    fareStatus: 'official',
    submittedDate: new Date().toLocaleDateString('en-KE'),
    submittedTime: '7:00 am',
  }

  return (
    <>
      <PageHeader eyebrow="Booking" title="Booking Confirmation" />
      <BookingProgress currentStep={6} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <BookingSuccess
          booking={mockBooking}
          businessEmailSent={businessEmailSent}
          customerEmailSent={customerEmailSent}
          customerEmailAddress={customerEmailAddress}
        />
      </div>
    </>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  )
}
