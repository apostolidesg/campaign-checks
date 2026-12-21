import { COMMA, DIGITS_AND_SEPARATORS, DOT, GROUPED_BY, ONLY_DIGITS, SPACES_AND_EURO } from '../constants/numbers.js'

function withoutThousands(integerText, thousands) {
  if (ONLY_DIGITS.test(integerText)) return integerText
  return GROUPED_BY[thousands].test(integerText) ? integerText.replaceAll(thousands, '') : null
}

function withDecimal(text, decimal) {
  const thousands = decimal === DOT ? COMMA : DOT
  const parts = text.split(decimal)
  if (parts.length !== 2) return null

  const integerText = withoutThousands(parts[0], thousands)
  if (integerText === null || !ONLY_DIGITS.test(parts[1])) return null
  return `${integerText}${DOT}${parts[1]}`
}

function toPlainNumberText(text) {
  const lastDot = text.lastIndexOf(DOT)
  const lastComma = text.lastIndexOf(COMMA)
  if (lastDot === -1 && lastComma === -1) return text
  if (lastDot !== -1 && lastComma !== -1) return withDecimal(text, lastDot > lastComma ? DOT : COMMA)

  const separator = lastDot === -1 ? COMMA : DOT
  if (GROUPED_BY[separator].test(text)) return text.replaceAll(separator, '')
  return withDecimal(text, separator)
}

export function parseTypedNumber(text) {
  const cleaned = text.replace(SPACES_AND_EURO, '')
  if (cleaned === '') return null
  if (!DIGITS_AND_SEPARATORS.test(cleaned)) return Number.NaN

  const plain = toPlainNumberText(cleaned)
  return plain === null ? Number.NaN : Number(plain)
}

export function toDraft(value) {
  return value === null ? '' : String(value).replace(DOT, COMMA)
}
