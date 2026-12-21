import { CENTS_IN_EURO, PLAIN_NUMBER } from '../constants/numbers.js'

export function toNumber(text) {
  const cleaned = (text ?? '').replaceAll(',', '').trim()
  return PLAIN_NUMBER.test(cleaned) ? Number(cleaned) : null
}

export function roundToCents(amount) {
  return Math.round(amount * CENTS_IN_EURO) / CENTS_IN_EURO
}
