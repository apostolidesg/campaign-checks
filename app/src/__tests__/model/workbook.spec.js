import { describe, expect, it } from 'vitest'
import { COLUMNS } from '../../constants/columns.js'
import { computeRow } from '../../model/campaignRow.js'
import { buildWorkbook, exportFileName } from '../../model/workbook.js'
import { dayOf } from '../../util/days.js'

const ORANGE = 'FFF8CBAD'
const EURO_FORMAT = '#,##0.00\\ "€"'

const campaign = {
  campaign: 'Brand Search',
  status: 'Eligible',
  defaultKpi: 'Clicks',
  reachedByKpi: { Clicks: 100, Impressions: 5000, Views: null },
  costUtd: 900,
  start: dayOf(2026, 0, 1),
  end: dayOf(2026, 11, 31),
}
const endOfJune = dayOf(2026, 5, 30)
const afterTheEnd = dayOf(2027, 0, 15)

const columnIndex = (key) => COLUMNS.findIndex((column) => column.key === key)

function exportOf(typed, today) {
  const sheets = [
    { name: 'All years', rows: [] },
    { name: '2026', rows: [computeRow(campaign, typed, today)] },
  ]
  return buildWorkbook(sheets, '2026')
}

describe('the workbook that is downloaded', () => {
  const workbook = exportOf({ totalTarget: 1000, totalCost: 1000 }, endOfJune)
  const [emptySheet, sheet] = workbook.sheets
  const cellOf = (key) => sheet.rows[1][columnIndex(key)]

  it('has one sheet per tab and opens on the tab you were looking at', () => {
    expect(workbook.sheets.map((each) => each.name)).toEqual(['All years', '2026'])
    expect(workbook.activeSheetIndex).toBe(1)
  })

  it('starts every sheet with the column names in bold', () => {
    const headerRow = COLUMNS.map((column) => ({ value: column.header, isBold: true, align: 'center' }))

    expect(sheet.rows[0]).toEqual(headerRow)
    expect(emptySheet.rows).toEqual([headerRow])
    expect(sheet.rows).toHaveLength(2)
  })

  it('writes dates as Excel day numbers, with the format in lowercase', () => {
    expect(cellOf('start')).toEqual({ value: 46023, format: 'd-mmm-yy', align: 'center' })
    expect(cellOf('end')).toEqual({ value: 46387, format: 'd-mmm-yy', align: 'center' })
  })

  it('keeps numbers as numbers and gives each kind its format', () => {
    expect(cellOf('totalDays')).toEqual({ value: 365, format: '#,##0', align: 'center' })
    expect(cellOf('targetUtd')).toEqual({ value: 100, format: '#,##0', align: 'center' })
    expect(cellOf('costUtd')).toEqual({ value: 900, format: EURO_FORMAT, align: 'center' })
    expect(cellOf('costPercent')).toEqual({ value: 0.9, format: '0%', align: 'center' })
  })

  it('writes the two checks as TRUE / FALSE and the words as text', () => {
    expect(cellOf('costVsDays')).toEqual({ value: true, align: 'center' })
    expect(cellOf('costVsTarget')).toEqual({ value: false, align: 'center' })
    expect(cellOf('kpi')).toEqual({ value: 'Clicks', align: 'center' })
    expect(cellOf('status')).toEqual({ value: 'Eligible', align: 'center' })
  })

  it('keeps the plan on the left, in bold', () => {
    expect(cellOf('plan')).toEqual({ value: 'Brand Search', isBold: true, align: 'left' })
  })

  it('paints the cells that the page marks orange', () => {
    expect(cellOf('targetPercent')).toEqual({ value: 0.1, format: '0%', align: 'center', fill: ORANGE })
    expect(cellOf('totalTarget')).toEqual({ value: 1000, format: '#,##0', align: 'center', fill: ORANGE })
    expect(cellOf('totalCost')).toEqual({ value: 1000, format: EURO_FORMAT, align: 'center' })
  })

  it('makes each column as wide as its longest text, plus some air', () => {
    expect(sheet.columnWidths).toHaveLength(COLUMNS.length)
    expect(sheet.columnWidths[columnIndex('plan')]).toBe('Brand Search'.length + 2)
    expect(sheet.columnWidths[columnIndex('start')]).toBe('Start date'.length + 2)
    expect(emptySheet.columnWidths[columnIndex('plan')]).toBe('Plan'.length + 2)
  })
})

describe('cells without a number', () => {
  const [, sheet] = exportOf(undefined, afterTheEnd).sheets
  const cellOf = (key) => sheet.rows[1][columnIndex(key)]

  it('leaves an empty cell empty', () => {
    expect(cellOf('totalTarget')).toBeNull()
    expect(cellOf('costPercent')).toBeNull()
    expect(cellOf('costVsDays')).toBeNull()
  })

  it('keeps the dash of an ended campaign as text', () => {
    expect(cellOf('daysUtd')).toEqual({ value: '-', align: 'center' })
    expect(cellOf('status')).toEqual({ value: 'Ended', align: 'center' })
  })
})

describe('the name of the downloaded file', () => {
  it('carries the day of the download', () => {
    expect(exportFileName(dayOf(2026, 11, 21))).toBe('campaign-checks-2026-12-21.xlsx')
  })
})
