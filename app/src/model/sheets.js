import { DECEMBER, FIRST_DAY, JANUARY, LAST_DAY_OF_DECEMBER } from '../constants/dates.js'
import { ALL_YEARS } from '../constants/sheet.js'
import { dayOf } from '../util/days.js'
import { periodOf } from './periods.js'

function latestMonthOf(campaigns) {
  const months = campaigns.flatMap((campaign) => [...campaign.byYear.values()].flatMap((yearValues) => yearValues.activeMonths))
  return months.length === 0 ? null : Math.max(...months)
}

function periodOfYear(year, activeMonths, latestMonth) {
  if (activeMonths.length > 0) return periodOf(activeMonths, latestMonth)
  return { start: dayOf(year, JANUARY, FIRST_DAY), end: dayOf(year, DECEMBER, LAST_DAY_OF_DECEMBER), pauses: [] }
}

function rowsOfYear(campaigns, year, latestMonth) {
  return campaigns
    .filter((campaign) => campaign.byYear.has(year))
    .map((campaign) => {
      const { activeMonths, ...yearValues } = campaign.byYear.get(year)
      return { ...campaign, ...yearValues, ...periodOfYear(year, activeMonths, latestMonth) }
    })
}

export function buildSheets(campaigns) {
  const years = new Set(campaigns.flatMap((campaign) => [...campaign.byYear.keys()]))
  const sortedYears = [...years].sort((earlier, later) => earlier - later)
  const latestMonth = latestMonthOf(campaigns)

  return [
    { name: ALL_YEARS, rows: campaigns },
    ...sortedYears.map((year) => ({ name: String(year), rows: rowsOfYear(campaigns, year, latestMonth) })),
  ]
}
