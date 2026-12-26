'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export function PassengerForm({
  from,
  to,
  date,
  passengers,
  scheduleId,
  seats,
}: {
  from: string
  to: string
  date: string
  passengers: string
  scheduleId: string
  seats: string
}) {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [mpesaPhone, setMpesaPhone] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const newErrors: Record<string, string> = {}
    
    if (!fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!phone.trim()) newErrors.phone = 'Phone number is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    if (!mpesaPhone.trim()) newErrors.mpesaPhone = 'M-Pesa number is required'
    
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email address'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const params = new URLSearchParams({
      from,
      to,
      date,
      passengers,
      scheduleId,
      seats,
      fullName,
      phone,
      email,
      mpesaPhone,
    })
    router.push(`/book/review?${params.toString()}`)
  }

  function handleBack() {
    const params = new URLSearchParams({
      from,
      to,
      date,
      passengers,
      scheduleId,
    })
    router.push(`/book/seats?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <div className="grid gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="text-sm font-medium">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            className="w-full rounded-lg border border-input bg-card px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
          />
          {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            className="w-full rounded-lg border border-input bg-card px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07XX XXX XXX"
          />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-input bg-card px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="mpesaPhone" className="text-sm font-medium">
            M-Pesa Number <span className="text-destructive">*</span>
          </label>
          <input
            id="mpesaPhone"
            type="tel"
            className="w-full rounded-lg border border-input bg-card px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={mpesaPhone}
            onChange={(e) => setMpesaPhone(e.target.value)}
            placeholder="07XX XXX XXX"
          />
          {errors.mpesaPhone && <p className="text-sm text-destructive">{errors.mpesaPhone}</p>}
          <p className="text-xs text-muted-foreground">
            This number will receive the M-Pesa payment prompt
          </p>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button
          type="button"
          onClick={handleBack}
          disabled={submitting}
          className="rounded-lg border border-input bg-card px-6 py-3 font-semibold hover:bg-accent disabled:opacity-60"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          {submitting ? 'Validating...' : 'Continue to Review'}
        </button>
      </div>
    </form>
  )
}
