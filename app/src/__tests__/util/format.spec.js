import { describe, expect, it } from 'vitest'
import { dayOf } from '../../util/days.js'
import { formatCell } from '../../util/format.js'

describe('how a cell is shown', () => {
  it('follows the formats of the Excel', () => {
    expect(formatCell(dayOf(2026, 11, 31), 'date')).toBe('31-Dec-26')
    expect(formatCell(dayOf(2026, 8, 1), 'date')).toBe('1-Sep-26')
    expect(formatCell(30556, 'whole')).toBe('30.556')
    expect(formatCell(5830, 'whole')).toBe('5.830')
    expect(formatCell(2493.716, 'money')).toBe('2.493,72\u00a0€')
    expect(formatCell(-874.33, 'money')).toBe('-874,33\u00a0€')
    expect(formatCell(1.1589, 'percent')).toBe('116%')
    expect(formatCell(true, 'check')).toBe('TRUE')
    expect(formatCell(false, 'check')).toBe('FALSE')
  })

  it('shows nothing for an empty cell and keeps a dash as it is', () => {
    expect(formatCell(null, 'money')).toBe('')
    expect(formatCell('-', 'whole')).toBe('-')
    expect(formatCell('Eligible (Limited)', 'text')).toBe('Eligible (Limited)')
  })
})
