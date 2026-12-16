export interface Faq {
  question: string
  answer: string
  awaitingConfirmation?: boolean
}

export const faqs: Faq[] = [
  {
    question: 'What routes do you cover?',
    answer:
      'We operate daily services on major routes including Nairobi to Kisumu, Kisii and Busia, among others. Call us to ask about destinations not listed on our Routes page.',
  },
  {
    question: 'How do I book a ticket?',
    answer:
      'Search your route on this website, choose your preferred seats, enter your details and submit. You can also book by phone on 0111 056 560 or at our offices.',
  },
  {
    question: 'How do I choose my seat?',
    answer:
      'After choosing a departure, tap the seats you prefer on the seat plan — one per passenger. Seat choices are preferences: our team confirms the final seat allocation with you.',
  },
  {
    question: 'How do I pay?',
    answer:
      'We accept payment through M-Pesa. After you submit a booking, wait for the M-Pesa payment prompt on the phone number you provided and follow the instructions.',
  },
  {
    question: 'What happens after submitting my booking?',
    answer:
      'Your booking details are sent to our booking team with the status PENDING. We confirm availability and the final fare, then you complete payment via M-Pesa. Your seat is secured only once payment is confirmed.',
  },
  {
    question: 'Can I change my travel date?',
    answer:
      'Our date-change policy has not yet been published online. Please call us with your booking reference and our team will advise.',
    awaitingConfirmation: true,
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'Our cancellation and refund policy has not yet been published online. Please contact us before travel with your booking reference.',
    awaitingConfirmation: true,
  },
  {
    question: 'How early should I arrive?',
    answer:
      'A recommended reporting time has not yet been published online. Please confirm the reporting time with our team when your booking is confirmed.',
    awaitingConfirmation: true,
  },
  {
    question: 'What is the luggage allowance?',
    answer:
      'Our luggage allowance has not yet been published online. Please ask our team, especially if you are travelling with large or heavy items.',
    awaitingConfirmation: true,
  },
  {
    question: 'What safety measures do you have?',
    answer:
      'Our buses are driven by experienced, certified drivers who strictly follow safety protocols, and every vehicle undergoes rigorous safety checks.',
  },
  {
    question: 'How do I contact customer support?',
    answer:
      'Call 0722 221 290, 0726 511 628 or 0111 056 560, email info@theguardiancoach.com, or visit our head office at Railways, Nairobi.',
  },
]
