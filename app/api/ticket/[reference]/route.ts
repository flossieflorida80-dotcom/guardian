import { NextResponse } from 'next/server'
import { jsPDF } from 'jspdf'

export const runtime = 'nodejs'

// Mock booking storage - in production, this would be a database
// For now, we'll generate a ticket based on the reference alone
// The ticket will show that it's a placeholder requiring backend storage

export async function GET(
  request: Request,
  { params }: { params: Promise<{ reference: string }> }
) {
  const { reference } = await params

  if (!reference) {
    return NextResponse.json({ error: 'Reference required' }, { status: 400 })
  }

  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    // Add ticket header
    doc.setFillColor(18, 53, 91) // Dark blue
    doc.rect(0, 0, 210, 40, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.text('THE GUARDIAN COACH', 105, 20, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text('Your Journey, Our Priority', 105, 30, { align: 'center' })

    // Add booking reference
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text(`BOOKING REFERENCE: ${reference}`, 105, 55, { align: 'center' })

    // Add payment status
    doc.setFillColor(255, 193, 7) // Yellow
    doc.rect(20, 60, 170, 15, 'F')
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('PAYMENT STATUS: PENDING PAYMENT', 105, 70, { align: 'center' })

    // Add payment notice
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const notice = [
      'IMPORTANT PAYMENT NOTICE',
      'This ticket is a booking confirmation only and is valid for travel only after full payment',
      'has been completed and confirmed by The Guardian Coach. The applicable payment instructions',
      'will be sent by our support team, or you will receive a payment prompt on your registered',
      'phone number where that payment option is available. Please complete payment to secure',
      'your booking. Your booking will only be approved after payment has been successfully',
      'received and verified.'
    ]
    
    let y = 85
    notice.forEach((line, i) => {
      if (i === 0) {
        doc.setFont('helvetica', 'bold')
      } else {
        doc.setFont('helvetica', 'normal')
      }
      doc.text(line, 105, y, { align: 'center' })
      y += 5
    })

    // Add ticket details placeholder
    y += 10
    doc.setDrawColor(0, 0, 0)
    doc.setLineWidth(0.5)
    doc.line(20, y, 190, y)
    y += 10

    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('BOOKING DETAILS', 105, y, { align: 'center' })
    y += 10

    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    
    // Since we don't have the actual booking data stored, we'll show a message
    // In production, this would fetch the actual booking from a database
    doc.text('Please contact our support team for your complete booking details.', 105, y, { align: 'center' })
    y += 8
    doc.text('Ensure payment is completed to finalize your booking.', 105, y, { align: 'center' })

    // Add footer
    y = 270
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 100, 100)
    doc.text('The Guardian Coach - Safe, Reliable, Comfortable', 105, y, { align: 'center' })
    doc.text('For inquiries: 0111 056 560 | bookings@theguardian.co.ke', 105, y + 5, { align: 'center' })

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
