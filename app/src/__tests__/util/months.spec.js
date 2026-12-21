import { describe, expect, it } from 'vitest'
import { dayOf } from '../../util/days.js'
import { lastDayOfMonth, lastDayOfYear, monthOf, nextMonth, yearOf } from '../../util/months.js'

describe('a month of the export', () => {
  it('is read as its first day', () => {
    expect(monthOf('January 2026')).toBe(dayOf(2026, 0, 1))
    expect(monthOf('December 2025')).toBe(dayOf(2025, 11, 1))
    expect(monthOf(' September 2026 ')).toBe(dayOf(2026, 8, 1))
  })

  it('is nothing when the text is not a month', () => {
    expect(monthOf('2026')).toBeNull()
    expect(monthOf('Q1 2026')).toBeNull()
    expect(monthOf('Ιανουάριος 2026')).toBeNull()
    expect(monthOf(undefined)).toBeNull()
  })

  it('knows its year, the month after it and its last day', () => {
    expect(yearOf(dayOf(2026, 1, 1))).toBe(2026)
    expect(nextMonth(dayOf(2026, 1, 1))).toBe(dayOf(2026, 2, 1))
    expect(nextMonth(dayOf(2026, 11, 1))).toBe(dayOf(2027, 0, 1))
    expect(lastDayOfMonth(dayOf(2026, 1, 1))).toBe(dayOf(2026, 1, 28))
    expect(lastDayOfMonth(dayOf(2024, 1, 1))).toBe(dayOf(2024, 1, 29))
    expect(lastDayOfMonth(dayOf(2026, 11, 1))).toBe(dayOf(2026, 11, 31))
    expect(lastDayOfYear(dayOf(2026, 5, 1))).toBe(dayOf(2026, 11, 31))
  })
})
