'use client'

import { Bus, Menu, Phone, X, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { company } from '@/data/company'
import { linkButton } from '@/lib/link-styles'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/routes', label: 'Routes & Fares' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Bus className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold">{company.name}</span>
            <span className="text-xs text-primary-foreground/70">{company.slogan}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground',
                pathname.startsWith(item.href) && 'text-primary-foreground underline decoration-accent decoration-2 underline-offset-8',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${company.bookingLine.tel}`}
            className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground"
          >
            <Phone className="size-4" aria-hidden="true" />
            {company.bookingLine.display}
          </a>
          {company.whatsapp && (
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground"
              aria-label="Contact via WhatsApp"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          )}
          <Link href="/book" className={linkButton('accent', 'py-2')}>
            Book a seat
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 hover:bg-primary-foreground/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-primary-foreground/15 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                className="rounded-md px-3 py-3 text-base font-medium hover:bg-primary-foreground/10"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" onClick={() => setOpen(false)} className={linkButton('accent', 'mt-2')}>
              Book a seat
            </Link>
            <a href={`tel:${company.bookingLine.tel}`} className={linkButton('ghostLight')}>
              <Phone className="size-4" aria-hidden="true" />
              Call {company.bookingLine.display}
            </a>
            {company.whatsapp && (
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={linkButton('ghostLight')}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
