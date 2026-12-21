import {
  ACTIVITY_COLUMNS,
  CAMPAIGN_COLUMN,
  CAMPAIGN_TYPE_COLUMN,
  COLUMN_BY_KPI,
  COST_COLUMN,
  DAY_COLUMN,
  MONTH_COLUMN,
  STATUS_COLUMN,
  YEAR_COLUMN,
} from '../constants/googleAds.js'
import { DEFAULT_KPI, KPI_BY_CAMPAIGN_TYPE, KPI_NAMES } from '../constants/kpis.js'
import { dayFromText } from '../util/days.js'
import { monthOf, yearOf } from '../util/months.js'
import { roundToCents, toNumber } from '../util/numbers.js'

const reachedOf = (readKpi) => Object.fromEntries(KPI_NAMES.map((kpi) => [kpi, readKpi(kpi)]))

function nothingYet() {
  return { reachedByKpi: reachedOf(() => null), costUtd: null }
}

function valuesFromReport(row) {
  return {
    reachedByKpi: reachedOf((kpi) => toNumber(row[COLUMN_BY_KPI[kpi]])),
    costUtd: toNumber(row[COST_COLUMN]),
  }
}

function addUp(sum, value) {
  return value === null ? sum : roundToCents((sum ?? 0) + value)
}

function addValues(sums, values) {
  sums.costUtd = addUp(sums.costUtd, values.costUtd)
  for (const kpi of KPI_NAMES) sums.reachedByKpi[kpi] = addUp(sums.reachedByKpi[kpi], values.reachedByKpi[kpi])
}

function wasActive(row) {
  return ACTIVITY_COLUMNS.some((column) => (toNumber(row[column]) ?? 0) > 0)
}

function yearValuesOf(campaign, year) {
  if (!campaign.byYear.has(year)) campaign.byYear.set(year, { ...nothingYet(), activeMonths: [], activeDays: [] })
  return campaign.byYear.get(year)
}

function timeOf(row) {
  const day = dayFromText(row[DAY_COLUMN])
  if (day !== null) return { day, month: null, year: yearOf(day) }

  const month = monthOf(row[MONTH_COLUMN])
  return { day, month, year: month === null ? toNumber(row[YEAR_COLUMN]) : yearOf(month) }
}

export function isByDay(campaigns) {
  return campaigns.some((campaign) => campaign.lastDayInReport !== null)
}

export function readCampaigns(reportRows) {
  const campaigns = new Map()

  for (const row of reportRows) {
    const name = row[CAMPAIGN_COLUMN]
    if (!campaigns.has(name)) {
      campaigns.set(name, {
        campaign: name,
        status: (row[STATUS_COLUMN] ?? '').trim(),
        defaultKpi: KPI_BY_CAMPAIGN_TYPE[row[CAMPAIGN_TYPE_COLUMN]] ?? DEFAULT_KPI,
        start: null,
        end: null,
        pauses: [],
        lastDayInReport: null,
        ...nothingYet(),
        byYear: new Map(),
      })
    }
    const campaign = campaigns.get(name)
    const values = valuesFromReport(row)
    addValues(campaign, values)

    const { day, month, year } = timeOf(row)
    if (day !== null) campaign.lastDayInReport = Math.max(campaign.lastDayInReport ?? day, day)
    if (year === null || !wasActive(row)) continue

    const yearValues = yearValuesOf(campaign, year)
    addValues(yearValues, values)
    if (day !== null) yearValues.activeDays.push(day)
    if (month !== null) yearValues.activeMonths.push(month)
  }
  return [...campaigns.values()]
}
