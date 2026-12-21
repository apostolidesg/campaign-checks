import { MILLISECONDS_IN_DAY } from '../constants/dates.js'

export function dayOf(year, monthIndex, dayOfMonth) {
  return Date.UTC(year, monthIndex, dayOfMonth)
}

export function todayAsDay(now = new Date()) {
  return dayOf(now.getFullYear(), now.getMonth(), now.getDate())
}

export function daysBetween(fromDay, toDay) {
  return Math.round((toDay - fromDay) / MILLISECONDS_IN_DAY)
}

export function dayAfter(day) {
  return day + MILLISECONDS_IN_DAY
}

export function pausedDaysBefore(pauses, day) {
  return pauses.reduce((days, pause) => {
    const pausedUntil = Math.min(dayAfter(pause.end), day)
    return days + Math.max(0, daysBetween(pause.start, pausedUntil))
  }, 0)
}
