import { LOCALE, MONTHS, TWO_DIGIT_YEAR } from '../constants/format.js'

const wholeFormat = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0, useGrouping: 'always' })
const moneyFormat = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'EUR', useGrouping: 'always' })
const percentFormat = new Intl.NumberFormat(LOCALE, { style: 'percent', maximumFractionDigits: 0 })
const longDateFormat = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function formatDate(day) {
  const date = new Date(day)
  const year = String(date.getUTCFullYear() % TWO_DIGIT_YEAR).padStart(2, '0')
  return `${date.getUTCDate()}-${MONTHS[date.getUTCMonth()]}-${year}`
}

const FORMATTERS = {
  date: formatDate,
  whole: (value) => wholeFormat.format(value),
  money: (value) => moneyFormat.format(value),
  percent: (value) => percentFormat.format(value),
  check: (value) => (value ? 'TRUE' : 'FALSE'),
}

export function formatCell(value, kind) {
  if (value === null) return ''
  if (typeof value === 'string') return value
  return FORMATTERS[kind](value)
}

export function formatLongDate(day) {
  return longDateFormat.format(new Date(day))
}
