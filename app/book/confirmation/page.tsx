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

  // Use actual booking data from query parameters
  const booking: ConfirmedBooking = {
    reference: reference || 'GUA-XXXXX',
    fullName: searchParams.get('fullName') || 'Customer Name',
    phone: searchParams.get('phone') || '07XXXXXXXXX',
    email: searchParams.get('email') || customerEmailAddress,
    mpesaPhone: searchParams.get('mpesaPhone') || '07XXXXXXXXX',
    origin: searchParams.get('origin') || 'Nairobi',
    destination: searchParams.get('destination') || 'Kisumu',
    travelDate: searchParams.get('travelDate') || new Date().toISOString().split('T')[0],
    departureTime: searchParams.get('departureTime'),
    arrivalTime: searchParams.get('arrivalTime'),
    passengers: Number(searchParams.get('passengers')) || 1,
    seats: searchParams.get('seats')?.split(',') || ['1A'],
    farePerPassenger: Number(searchParams.get('farePerPassenger')) || 0,
    totalKes: Number(searchParams.get('totalKes')) || 0,
    paymentStatus: (searchParams.get('paymentStatus') as 'PENDING PAYMENT') || 'PENDING PAYMENT',
    fareStatus: searchParams.get('fareStatus') || 'official',
    submittedDate: searchParams.get('submittedDate') || new Date().toLocaleDateString('en-KE'),
    submittedTime: searchParams.get('submittedTime') || '7:00 am',
  }

  return (
    <>
      <PageHeader eyebrow="Booking" title="Booking Confirmation" />
      <BookingProgress currentStep={6} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <BookingSuccess
          booking={booking}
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
