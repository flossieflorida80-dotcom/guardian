import { NextResponse } from 'next/server'
import { jsPDF } from 'jspdf'

export const runtime = 'nodejs'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ reference: string }> }
) {
  const { reference } = await params
  const { searchParams } = new URL(request.url)
  
  // Get booking details from query parameters
  const fullName = searchParams.get('fullName') || ''
  const origin = searchParams.get('origin') || ''
  const destination = searchParams.get('destination') || ''
  const travelDate = searchParams.get('travelDate') || ''
  const departureTime = searchParams.get('departureTime') || ''
  const passengers = searchParams.get('passengers') || '1'
  const seats = searchParams.get('seats') || ''
  const totalKes = searchParams.get('totalKes') || '0'
  const farePerPassenger = searchParams.get('farePerPassenger') || '0'

  if (!reference) {
    return NextResponse.json({ error: 'Reference required' }, { status: 400 })
  }

  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    // Add ticket header with luxury design
    doc.setFillColor(18, 53, 91) // Dark blue
    doc.rect(0, 0, 210, 50, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(28)
    doc.setFont('helvetica', 'bold')
    doc.text('THE GUARDIAN COACH', 105, 20, { align: 'center' })
    
    doc.setFontSize(14)
    doc.setFont('helvetica', 'normal')
    doc.text('LUXURY BUS TRAVEL', 105, 30, { align: 'center' })
    doc.text('Your Journey, Our Priority', 105, 38, { align: 'center' })

    // Add booking reference
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text(`BOOKING REFERENCE: ${reference}`, 105, 65, { align: 'center' })

    // Add payment status
    doc.setFillColor(255, 193, 7) // Yellow
    doc.rect(20, 72, 170, 15, 'F')
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('PAYMENT STATUS: PENDING PAYMENT', 105, 82, { align: 'center' })

    // Add booking details
    let y = 105
    doc.setDrawColor(0, 0, 0)
    doc.setLineWidth(0.5)
    doc.line(20, y, 190, y)
    y += 10

    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('BOOKING DETAILS', 20, y)
    y += 10

    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    
    const details = [
      ['Passenger Name:', fullName],
      ['Route:', `${origin} → ${destination}`],
      ['Travel Date:', travelDate],
      ['Departure Time:', departureTime],
      ['Number of Passengers:', passengers],
      ['Seat Number(s):', seats],
      ['Fare per Passenger:', `KES ${farePerPassenger}`],
      ['Total Amount:', `KES ${totalKes}`],
    ]

    details.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold')
      doc.text(label, 20, y)
      doc.setFont('helvetica', 'normal')
      doc.text(value, 70, y)
      y += 8
    })

    // Add payment notice
    y += 5
    doc.setDrawColor(0, 0, 0)
    doc.line(20, y, 190, y)
    y += 10

    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('IMPORTANT – PAYMENT REQUIRED', 20, y)
    y += 6

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    const notice = [
      'This ticket is a booking confirmation only. It is applicable for travel only after full payment',
      'has been completed and verified by The Guardian Coach. The applicable payment instructions',
      'will be sent by our support team, or you may receive a payment prompt on your registered',
      'phone number where the payment option is available. Your booking will only be approved',
      'after payment has been successfully received and verified.'
    ]
    
    notice.forEach((line) => {
      doc.text(line, 20, y, { maxWidth: 170 })
      y += 5
    })

    // Add bus class notice
    y += 8
    doc.setDrawColor(0, 0, 0)
    doc.line(20, y, 190, y)
    y += 8
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.text('BUS CLASS: LUXURY COACH', 20, y)
    y += 6
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.text('Features: Comfortable seating, Air-conditioned, Professional service', 20, y)

    // Add footer
    y = 270
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 100, 100)
    doc.text('The Guardian Coach - Luxury Bus Travel | Safe, Reliable, Comfortable', 105, y, { align: 'center' })
    doc.text('For inquiries: 0735 242 920 | theguardianbus@gmail.com', 105, y + 5, { align: 'center' })
    doc.text('Website: https://the-guardian.co.ke', 105, y + 10, { align: 'center' })

    // Generate PDF buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'))

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Guardian-COACH-Ticket-${reference}.pdf"`,
      },
    })
  } catch (error) {
    console.error('[ticket] Error generating PDF:', error)
    return NextResponse.json(
      { error: 'Failed to generate ticket' },
      { status: 500 }
    )
  }
}
