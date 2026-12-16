const steps = [
  { title: 'Search', body: 'Choose your route, travel date and number of passengers.' },
  { title: 'Pick a seat', body: 'Select your departure and your preferred seats on the coach plan.' },
  { title: 'Submit details', body: 'Enter your name, phone, email and the M-Pesa number to bill.' },
  { title: 'Pay by M-Pesa', body: 'We confirm your booking and send an M-Pesa prompt. Your seat is secured once paid.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="how-heading" className="text-3xl font-bold text-balance">
          How booking works
        </h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t-2 border-primary pt-4">
              <span className="font-heading text-sm font-bold text-primary">Step {i + 1}</span>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
