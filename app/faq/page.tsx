import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { faqs } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about booking, M-Pesa payment, luggage and travel with The Guardian Coach.',
}

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Questions travellers ask" />
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-12">
        {faqs.map((f) => (
          <details key={f.question} className="group rounded-xl border bg-card p-5 open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold">
              {f.question}
              <span aria-hidden="true" className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
            {f.awaitingConfirmation && (
              <p className="mt-2 text-xs font-medium text-foreground">Please call us to confirm the latest policy.</p>
            )}
          </details>
        ))}
      </div>
    </>
  )
}
