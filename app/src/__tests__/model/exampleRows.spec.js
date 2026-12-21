import { describe, expect, it } from 'vitest'
import { COST_VS_DAYS_FLOOR } from '../../constants/rules.js'
import { exampleColumns, exampleRows } from '../../model/exampleRows.js'

const texts = (row) => row.cells.map((cell) => cell.text)
const percent = (text) => Number(text.replace('%', '')) / 100

describe('the example on the landing', () => {
  it('uses the tool’s own columns, by the tool’s own names', () => {
    expect(exampleColumns.map((column) => column.header)).toEqual([
      'Plan',
      'Start date',
      'End date',
      'Total days',
      'Days %',
      'Cost %',
      'Cost% / DAYS %',
    ])
  })

  it('shows four made-up campaigns, worked out by the tool’s rules', () => {
    const rows = exampleRows('el')

    expect(rows.map((row) => row.name)).toEqual([
      'Search · Brand',
      'YouTube · Άνοιξη',
      'Display · Εκπτώσεις',
      'Search · Χριστούγεννα',
    ])
    expect(rows.map(texts)).toEqual([
      ['1-Jan-26', '31-Dec-26', '365', '97%', '95%', 'TRUE'],
      ['2-Mar-26', '30-Apr-26', '60', '100%', '100%', 'TRUE'],
      ['6-Jul-26', '2-Aug-26', '28', '100%', '71%', 'FALSE'],
      ['16-Nov-26', '31-Dec-26', '46', '76%', '74%', 'TRUE'],
    ])
  })

  it('says TRUE when Cost % is at least 90% of Days %', () => {
    for (const row of exampleRows('el')) {
      const [, , , daysPercent, costPercent] = texts(row)
      expect(row.isOnTrack).toBe(percent(costPercent) >= percent(daysPercent) * COST_VS_DAYS_FLOOR)
    }
  })

  it('names the campaigns in the language of the page, with the same numbers', () => {
    const greek = exampleRows('el')
    const english = exampleRows('en')

    expect(english.map((row) => row.name)).toEqual(['Search · Brand', 'YouTube · Spring', 'Display · Sales', 'Search · Christmas'])
    expect(english.map((row) => row.language)).toEqual(['en', 'en', 'en', 'en'])
    expect(english.map(texts)).toEqual(greek.map(texts))
  })
})
