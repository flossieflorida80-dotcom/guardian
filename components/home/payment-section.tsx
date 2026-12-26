import { ShieldCheck } from 'lucide-react'
import Image from 'next/image'

export function PaymentSection() {
  return (
    <section aria-labelledby="pay-heading" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl">
        <Image
          src="/images/payment-phone.png"
          alt="A traveller holding a phone showing an M-Pesa payment prompt"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-5">
        <h2 id="pay-heading" className="text-3xl font-bold text-balance">
          Pay safely with M-Pesa — only after we confirm
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          We never ask for your M-Pesa PIN on this website. After you submit, our team checks availability and sends a
          payment prompt to the M-Pesa number you gave. Enter your PIN on your phone to complete payment.
        </p>
        <ul className="flex flex-col gap-3">
          {[
            'Your booking starts as PENDING PAYMENT until payment is received.',
            'You get a booking reference immediately to quote when you call.',
            'Your seat is secured only after payment is confirmed by our team.',
            'The ticket is a booking confirmation only, valid for travel after full payment.',
          ].map((t) => (
            <li key={t} className="flex items-start gap-3 text-sm leading-relaxed">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
