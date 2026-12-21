import { SIGNED_KINDS, TONE } from '../constants/tones.js'

export function cellTone(value, kind) {
  if (kind === 'check' && typeof value === 'boolean') return value ? TONE.PASSED : TONE.FAILED
  if (SIGNED_KINDS.includes(kind) && typeof value === 'number' && value < 0) return TONE.NEGATIVE
  return null
}
