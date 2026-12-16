import { cn } from '@/lib/utils'

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
  outline: 'border border-input bg-card text-foreground hover:bg-secondary',
  ghostLight: 'border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground/10',
} as const

export function linkButton(variant: keyof typeof variants = 'primary', className?: string) {
  return cn(base, variants[variant], className)
}
