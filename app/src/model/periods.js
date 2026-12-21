import { lastDayOfMonth, lastDayOfYear, nextMonth } from '../util/months.js'

function pausesBetween(months) {
  const pauses = []
  for (let month = nextMonth(months[0]); month < months.at(-1); month = nextMonth(month)) {
    if (!months.includes(month)) pauses.push({ start: month, end: lastDayOfMonth(month) })
  }
  return pauses
}

export function periodOf(activeMonths, latestMonth) {
  const months = [...activeMonths].sort((earlier, later) => earlier - later)
  const lastMonth = months.at(-1)

  return {
    start: months[0],
    end: lastMonth === latestMonth ? lastDayOfYear(lastMonth) : lastDayOfMonth(lastMonth),
    pauses: pausesBetween(months),
  }
}
