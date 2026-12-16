import type { VerificationStatus } from '@/types/transport'
import { cn } from '@/lib/utils'

const labels: Record<VerificationStatus, string> = {
  official: 'Confirmed by operator',
  indicative: 'Indicative — confirmed on booking',
  unpublished: 'Confirmed after booking',
}

export function VerificationBadge({ status, className }: { status: VerificationStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        status === 'official' ? 'bg-success/10 text-success' : 'bg-accent/20 text-foreground',
        className,
      )}
    >
      {labels[status]}
    </span>
  )
}
