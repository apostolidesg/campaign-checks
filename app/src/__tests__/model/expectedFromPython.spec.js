import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COLUMNS } from '../../constants/columns.js'
import { computeRow } from '../../model/campaignRow.js'
import { readCampaigns } from '../../model/campaigns.js'
import { readReport } from '../../model/readReport.js'
import { buildSheets } from '../../model/sheets.js'
import { dayOf } from '../../util/days.js'

const fixture = (name) => readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
const expected = JSON.parse(fixture('expected-from-python.json'))
const EMPTY_IN_EXCEL = ''
const ISO_DAY_LENGTH = 10

function asDay(isoDay) {
  const [year, month, day] = isoDay.split('-').map(Number)
  return dayOf(year, month - 1, day)
}

function asExcelValue(value, kind) {
  if (value === null) return EMPTY_IN_EXCEL
  if (kind === 'date') return new Date(value).toISOString().slice(0, ISO_DAY_LENGTH)
  return value
}

function typedIn(expectedRow) {
  const typed = {}
  for (const column of COLUMNS.filter((candidate) => candidate.typed)) {
    const value = expectedRow[column.header]
    typed[column.key] = value === EMPTY_IN_EXCEL ? null : value
  }
  return typed
}

function expectSameAsPython(csvName, scenario) {
  const report = readReport(fixture(csvName))
  const sheets = buildSheets(readCampaigns(report.rows))
  const today = asDay(scenario.today)

  expect(sheets.map((sheet) => sheet.name)).toEqual(scenario.sheets.map((sheet) => sheet.name))
  expect(report.period).toBe(scenario.sheets[0].period)

  sheets.forEach((sheet, sheetIndex) => {
    const expectedRows = scenario.sheets[sheetIndex].rows
    expect(sheet.rows.map((row) => row.campaign)).toEqual(expectedRows.map((row) => row.Plan))

    sheet.rows.forEach((row, rowIndex) => {
      const expectedRow = expectedRows[rowIndex]
      const computed = computeRow(row, { ...typedIn(expectedRow), kpi: expectedRow.KPI }, today)
      const place = `${scenario.today} / ${sheet.name} / ${row.campaign}`

      for (const column of COLUMNS) {
        const actual = asExcelValue(computed[column.key], column.kind)
        const wanted = expectedRow[column.header]
        if (typeof wanted === 'number') {
          expect(actual, `${place} / ${column.header}`).toBeCloseTo(wanted, 9)
        } else {
          expect(actual, `${place} / ${column.header}`).toBe(wanted)
        }
      }
      const orangeHeaders = COLUMNS.filter((column) => computed.warnings.includes(column.key)).map((column) => column.header)
      expect(orangeHeaders.sort(), `${place} / orange`).toEqual(expectedRow.orange)
    })
  })
}

describe('the same numbers as the Python script', () => {
  for (const scenario of expected.scenarios) {
    it(`report split by year, today ${scenario.today}`, () => {
      expectSameAsPython('report-by-year.csv', scenario)
    })
  }

  it('report with one period and no Year column', () => {
    expectSameAsPython('report-one-period.csv', expected.unsplit)
  })
})
