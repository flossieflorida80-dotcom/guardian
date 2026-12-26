import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  { step: 1, label: 'Journey', path: '/book' },
  { step: 2, label: 'Departure', path: '/book/departure' },
  { step: 3, label: 'Seats', path: '/book/seats' },
  { step: 4, label: 'Passenger', path: '/book/passenger' },
  { step: 5, label: 'Review', path: '/book/review' },
  { step: 6, label: 'Confirmation', path: '/book/confirmation' },
]

export function BookingProgress({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-2 overflow-x-auto py-4 text-sm font-medium text-muted-foreground">
      {steps.map((s, index) => {
        const isCompleted = s.step < currentStep
        const isCurrent = s.step === currentStep
        return (
          <div key={s.step} className="flex items-center gap-2 whitespace-nowrap">
            <span className={cn(
              'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold',
              isCompleted ? 'bg-success text-success-foreground' : isCurrent ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            )}>
              {isCompleted ? <Check className="size-4" aria-hidden="true" /> : s.step}
            </span>
            <span className={isCurrent ? 'text-foreground font-semibold' : ''}>{s.label}</span>
            {index < steps.length - 1 && <span className="mx-1 text-muted-foreground">→</span>}
          </div>
        )
      })}
    </div>
  )
}
