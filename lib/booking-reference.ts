import { createHash } from 'node:crypto'

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

/**
 * Derived from the client's per-booking idempotency key so a retried submission, even on a
 * different serverless instance, produces the same reference as the original attempt.
 */
export function bookingReferenceFromKey(idempotencyKey: string): string {
  const digest = createHash('sha256').update(`gc-booking:${idempotencyKey}`).digest()
  let code = ''
  for (let i = 0; i < 8; i++) code += ALPHABET[digest[i] % ALPHABET.length]
  return `GC-${code.slice(0, 4)}-${code.slice(4)}`
}
