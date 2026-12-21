import { DECEMBER, FIRST_DAY, LAST_DAY_OF_DECEMBER, MILLISECONDS_IN_DAY } from '../constants/dates.js'
import { MONTH_AND_YEAR, MONTH_NAMES } from '../constants/googleAds.js'
import { dayOf } from './days.js'

export function monthOf(text) {
  const [, name, year] = (text ?? '').trim().match(MONTH_AND_YEAR) ?? []
  const monthIndex = MONTH_NAMES.indexOf(name)
  return monthIndex < 0 ? null : dayOf(Number(year), monthIndex, FIRST_DAY)
}

export function yearOf(day) {
  return new Date(day).getUTCFullYear()
}

export function nextMonth(month) {
  const date = new Date(month)
  return dayOf(date.getUTCFullYear(), date.getUTCMonth() + 1, FIRST_DAY)
}

export function lastDayOfMonth(month) {
  return nextMonth(month) - MILLISECONDS_IN_DAY
}

export function lastDayOfYear(day) {
  return dayOf(yearOf(day), DECEMBER, LAST_DAY_OF_DECEMBER)
}
