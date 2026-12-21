import { describe, expect, it } from 'vitest'
import { dayBefore, dayFromText, dayOf } from '../../util/days.js'

describe('a day of the export', () => {
  it('is read from its year, month and day', () => {
    expect(dayFromText('2026-01-01')).toBe(dayOf(2026, 0, 1))
    expect(dayFromText(' 2026-12-20 ')).toBe(dayOf(2026, 11, 20))
    expect(dayFromText('2024-02-29')).toBe(dayOf(2024, 1, 29))
  })

  it('is nothing when the text is not a day', () => {
    expect(dayFromText('January 2026')).toBeNull()
    expect(dayFromText('2026')).toBeNull()
    expect(dayFromText('2026-02-30')).toBeNull()
    expect(dayFromText('2026-13-01')).toBeNull()
    expect(dayFromText(' --')).toBeNull()
    expect(dayFromText(undefined)).toBeNull()
  })

  it('knows the day before it', () => {
    expect(dayBefore(dayOf(2026, 2, 1))).toBe(dayOf(2026, 1, 28))
  })
})
