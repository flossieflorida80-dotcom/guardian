const KENYAN_PHONE = /^(?:\+?254|0)([17]\d{8})$/

/** Accepts 07XXXXXXXX, 01XXXXXXXX, +254XXXXXXXXX and 254XXXXXXXXX (spaces and dashes ignored). */
export function isValidKenyanPhone(value: string): boolean {
  return KENYAN_PHONE.test(value.replace(/[\s-]/g, ''))
}

/** Returns the number in +254XXXXXXXXX form, or null if invalid. */
export function normalizeKenyanPhone(value: string): string | null {
  const match = value.replace(/[\s-]/g, '').match(KENYAN_PHONE)
  return match ? `+254${match[1]}` : null
}

export function formatKenyanPhone(e164: string): string {
  const local = e164.replace(/^\+254/, '0')
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`
}
