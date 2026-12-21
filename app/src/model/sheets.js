import { DECEMBER, FIRST_DAY, JANUARY, LAST_DAY_OF_DECEMBER } from '../constants/dates.js'
import { DEFAULT_SETTINGS } from '../constants/settings.js'
import { ALL_YEARS } from '../constants/sheet.js'
import { dayOf } from '../util/days.js'
import { periodOfDays, periodOfMonths } from './periods.js'

const latestOf = (days) => (days.length === 0 ? null : Math.max(...days))

function latestMonthOf(campaigns) {
  return latestOf(campaigns.flatMap((campaign) => [...campaign.byYear.values()].flatMap((yearValues) => yearValues.activeMonths)))
}

function lastDayOfReport(campaigns) {
  return latestOf(campaigns.map((campaign) => campaign.lastDayInReport).filter((day) => day !== null))
}

function periodOfYear(year, { activeDays, activeMonths }, latest, settings) {
  if (activeDays.length > 0) return periodOfDays(activeDays, latest.day, settings.shortestPauseInDays)
  if (activeMonths.length > 0) return periodOfMonths(activeMonths, latest.month)
  return { start: dayOf(year, JANUARY, FIRST_DAY), end: dayOf(year, DECEMBER, LAST_DAY_OF_DECEMBER), pauses: [] }
}

function rowsOfYear(campaigns, year, latest, settings) {
  return campaigns
    .filter((campaign) => campaign.byYear.has(year))
    .map((campaign) => {
      const { activeDays, activeMonths, ...yearValues } = campaign.byYear.get(year)
      return { ...campaign, ...yearValues, ...periodOfYear(year, { activeDays, activeMonths }, latest, settings) }
    })
}

export function buildSheets(campaigns, settings = DEFAULT_SETTINGS) {
  const years = new Set(campaigns.flatMap((campaign) => [...campaign.byYear.keys()]))
  const sortedYears = [...years].sort((earlier, later) => earlier - later)
  const latest = { day: lastDayOfReport(campaigns), month: latestMonthOf(campaigns) }

  return [
    { name: ALL_YEARS, rows: campaigns },
    ...sortedYears.map((year) => ({ name: String(year), rows: rowsOfYear(campaigns, year, latest, settings) })),
  ]
}
