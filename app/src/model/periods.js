import { SHORTEST_PAUSE_IN_DAYS } from '../constants/rules.js'
import { dayAfter, dayBefore, daysBetween } from '../util/days.js'
import { lastDayOfMonth, lastDayOfYear, nextMonth } from '../util/months.js'

const earliestFirst = (earlier, later) => earlier - later

function pausesBetweenMonths(months) {
  const pauses = []
  for (let month = nextMonth(months[0]); month < months.at(-1); month = nextMonth(month)) {
    if (!months.includes(month)) pauses.push({ start: month, end: lastDayOfMonth(month) })
  }
  return pauses
}

function pausesBetweenDays(days) {
  const pauses = []
  let lastActiveDay = days[0]

  for (const day of days) {
    const firstQuietDay = dayAfter(lastActiveDay)
    const isPause = daysBetween(firstQuietDay, day) >= SHORTEST_PAUSE_IN_DAYS
    if (isPause) pauses.push({ start: firstQuietDay, end: dayBefore(day) })
    lastActiveDay = day
  }
  return pauses
}

export function periodOfMonths(activeMonths, latestMonth) {
  const months = [...activeMonths].sort(earliestFirst)
  const lastMonth = months.at(-1)

  return {
    start: months[0],
    end: lastMonth === latestMonth ? lastDayOfYear(lastMonth) : lastDayOfMonth(lastMonth),
    pauses: pausesBetweenMonths(months),
  }
}

export function periodOfDays(activeDays, lastDayOfReport) {
  const days = [...activeDays].sort(earliestFirst)
  const lastActiveDay = days.at(-1)
  const isStillRunning = daysBetween(lastActiveDay, lastDayOfReport) < SHORTEST_PAUSE_IN_DAYS

  return {
    start: days[0],
    end: isStillRunning ? lastDayOfYear(lastActiveDay) : lastActiveDay,
    pauses: pausesBetweenDays(days),
  }
}
