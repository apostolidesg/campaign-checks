import { describe, expect, it } from 'vitest'
import { computeRow } from '../../model/campaignRow.js'
import { readCampaigns } from '../../model/campaigns.js'
import { readReport } from '../../model/readReport.js'
import { buildSheets } from '../../model/sheets.js'
import { dayOf } from '../../util/days.js'

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const COLUMNS = 'Campaign,Status,Campaign type,TrueView views,Impr.,Clicks,Cost'

function monthRows(campaign, type, activeMonths) {
  return MONTH_NAMES.map((name, monthIndex) => {
    const numbers = activeMonths.includes(monthIndex) ? '0,"1,000",100,10.00' : '0,0,0,0.00'
    return `${name} 2026,${campaign},Eligible,${type},${numbers}`
  })
}

const byMonth = [
  'Campaign report',
  '"January 1, 2026 - December 20, 2026"',
  `Month,${COLUMNS}`,
  ...monthRows('Demo always on', 'Search', [0, 1, 2, 3, 4, 5, 8, 9, 10, 11]),
  ...monthRows('Demo flight', 'Display', [1, 3]),
  ...monthRows('Demo never ran', 'Search', []),
].join('\n')

const DAYS_IN_REPORT = 354
const isSummer = (monthIndex) => monthIndex === 6 || monthIndex === 7
const isQuietFebruaryWeekend = (monthIndex, dayOfMonth) => monthIndex === 1 && dayOfMonth >= 23 && dayOfMonth <= 26
const isJuneFlight = (monthIndex, dayOfMonth) => monthIndex === 5 && dayOfMonth >= 18
const isSeptemberFlight = (monthIndex, dayOfMonth) => monthIndex === 8 && dayOfMonth >= 9

function dayRows(campaign, type, isActiveOn) {
  return Array.from({ length: DAYS_IN_REPORT }, (_, offset) => {
    const date = new Date(dayOf(2026, 0, 1 + offset))
    const numbers = isActiveOn(date.getUTCMonth(), date.getUTCDate()) ? '0,"1,000",100,10.00' : '0,0,0,0.00'
    return `${date.toISOString().slice(0, 10)},${campaign},Eligible,${type},${numbers}`
  })
}

const byDay = [
  'Campaign report',
  '"January 1, 2026 - December 20, 2026"',
  `Day,${COLUMNS}`,
  ...dayRows('Demo always on', 'Search', (monthIndex, dayOfMonth) => !isSummer(monthIndex) && !isQuietFebruaryWeekend(monthIndex, dayOfMonth)),
  ...dayRows('Demo flight', 'Display', (monthIndex, dayOfMonth) => isJuneFlight(monthIndex, dayOfMonth) || isSeptemberFlight(monthIndex, dayOfMonth)),
  ...dayRows('Demo never ran', 'Search', () => false),
].join('\n')

const byYear = ['Campaign report', 'All time', `Year,${COLUMNS}`, '2026,Demo always on,Eligible,Search,0,"10,000","1,000",100.00'].join('\n')

const sheetsOf = (csv) => buildSheets(readCampaigns(readReport(csv).rows))
const rowOf = (sheet, campaign) => sheet.rows.find((row) => row.campaign === campaign)

describe('the tabs of a report by month', () => {
  const [allYears, year2026] = sheetsOf(byMonth)

  it('has a tab for the year of the months, with the campaigns that ran', () => {
    expect(sheetsOf(byMonth).map((sheet) => sheet.name)).toEqual(['All years', '2026'])
    expect(year2026.rows.map((row) => row.campaign)).toEqual(['Demo always on', 'Demo flight'])
  })

  it('gives each campaign the period of the months it ran', () => {
    const alwaysOn = rowOf(year2026, 'Demo always on')
    const flight = rowOf(year2026, 'Demo flight')

    expect(alwaysOn.start).toBe(dayOf(2026, 0, 1))
    expect(alwaysOn.end).toBe(dayOf(2026, 11, 31))
    expect(alwaysOn.pauses).toEqual([
      { start: dayOf(2026, 6, 1), end: dayOf(2026, 6, 31) },
      { start: dayOf(2026, 7, 1), end: dayOf(2026, 7, 31) },
    ])
    expect(flight.start).toBe(dayOf(2026, 1, 1))
    expect(flight.end).toBe(dayOf(2026, 3, 30))
    expect(flight.pauses).toEqual([{ start: dayOf(2026, 2, 1), end: dayOf(2026, 2, 31) }])
  })

  it('adds up the months of the year', () => {
    expect(rowOf(year2026, 'Demo always on').costUtd).toBe(100)
    expect(rowOf(year2026, 'Demo always on').reachedByKpi).toEqual({ Clicks: 1000, Impressions: 10000, Views: 0 })
    expect(rowOf(year2026, 'Demo flight').reachedByKpi.Impressions).toBe(2000)
    expect(rowOf(year2026, 'Demo flight')).not.toHaveProperty('activeMonths')
  })

  it('leaves the All years tab without dates', () => {
    expect(rowOf(allYears, 'Demo always on').start).toBeNull()
    expect(rowOf(allYears, 'Demo always on').pauses).toEqual([])
    expect(allYears.rows).toHaveLength(3)
  })
})

describe('the tabs of a report by day', () => {
  const [allYears, year2026] = sheetsOf(byDay)
  const alwaysOn = rowOf(year2026, 'Demo always on')
  const flight = rowOf(year2026, 'Demo flight')

  it('has a tab for the year of the days, with the campaigns that ran', () => {
    expect(sheetsOf(byDay).map((sheet) => sheet.name)).toEqual(['All years', '2026'])
    expect(year2026.rows.map((row) => row.campaign)).toEqual(['Demo always on', 'Demo flight'])
  })

  it('gives a campaign that stopped its first and its last active day', () => {
    expect(flight.start).toBe(dayOf(2026, 5, 18))
    expect(flight.end).toBe(dayOf(2026, 8, 30))
    expect(flight.pauses).toEqual([{ start: dayOf(2026, 6, 1), end: dayOf(2026, 8, 8) }])
  })

  it('lets a campaign that runs on the last day of the report run to the end of the year', () => {
    expect(alwaysOn.start).toBe(dayOf(2026, 0, 1))
    expect(alwaysOn.end).toBe(dayOf(2026, 11, 31))
  })

  it('takes the long pause out of the days and leaves the few quiet days in', () => {
    expect(alwaysOn.pauses).toEqual([{ start: dayOf(2026, 6, 1), end: dayOf(2026, 7, 31) }])

    const { totalDays, daysUtd } = computeRow(alwaysOn, undefined, dayOf(2026, 11, 21))
    expect(totalDays).toBe(303)
    expect(daysUtd).toBe(292)
    expect(computeRow(flight, undefined, dayOf(2026, 11, 21)).totalDays).toBe(35)
  })

  it('goes by the pause length of the settings', () => {
    const [, withShortPauses] = buildSheets(readCampaigns(readReport(byDay).rows), { shortestPauseInDays: 4 })
    const row = rowOf(withShortPauses, 'Demo always on')

    expect(row.pauses).toEqual([
      { start: dayOf(2026, 1, 23), end: dayOf(2026, 1, 26) },
      { start: dayOf(2026, 6, 1), end: dayOf(2026, 7, 31) },
    ])
    expect(computeRow(row, undefined, dayOf(2026, 11, 21)).totalDays).toBe(299)
  })

  it('adds up the days of the year', () => {
    expect(alwaysOn.costUtd).toBe(2880)
    expect(alwaysOn.reachedByKpi.Clicks).toBe(28800)
    expect(flight.reachedByKpi.Impressions).toBe(35000)
    expect(flight).not.toHaveProperty('activeDays')
  })

  it('leaves the All years tab without dates', () => {
    expect(rowOf(allYears, 'Demo flight').start).toBeNull()
    expect(allYears.rows).toHaveLength(3)
  })
})

describe('the tabs of a report by year', () => {
  it('keeps the whole year as the period, with no pause', () => {
    const [, year2026] = sheetsOf(byYear)
    const [row] = year2026.rows

    expect(row.start).toBe(dayOf(2026, 0, 1))
    expect(row.end).toBe(dayOf(2026, 11, 31))
    expect(row.pauses).toEqual([])
    expect(row.costUtd).toBe(100)
  })
})
