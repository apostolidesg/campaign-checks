import { describe, expect, it } from 'vitest'
import { periodOf } from '../../model/periods.js'
import { dayOf } from '../../util/days.js'

const month = (monthIndex) => dayOf(2026, monthIndex, 1)
const wholeMonth = (monthIndex, lastDay) => ({ start: month(monthIndex), end: dayOf(2026, monthIndex, lastDay) })
const DECEMBER = month(11)

describe('the period of a campaign, from the months it was active', () => {
  it('runs to the end of the year while the campaign is still active in the latest month', () => {
    const allButSummer = [0, 1, 2, 3, 4, 5, 8, 9, 10, 11].map(month)

    expect(periodOf(allButSummer, DECEMBER)).toEqual({
      start: dayOf(2026, 0, 1),
      end: dayOf(2026, 11, 31),
      pauses: [wholeMonth(6, 31), wholeMonth(7, 31)],
    })
  })

  it('ends with the last active month when the campaign stopped earlier', () => {
    expect(periodOf([month(1), month(3), month(5)], DECEMBER)).toEqual({
      start: dayOf(2026, 1, 1),
      end: dayOf(2026, 5, 30),
      pauses: [wholeMonth(2, 31), wholeMonth(4, 31)],
    })
  })

  it('has no pause when it ran one month only', () => {
    expect(periodOf([month(3)], DECEMBER)).toEqual({ start: dayOf(2026, 3, 1), end: dayOf(2026, 3, 30), pauses: [] })
  })

  it('counts a campaign as running when the report itself stops in that month', () => {
    expect(periodOf([month(1), month(4)], month(4))).toEqual({
      start: dayOf(2026, 1, 1),
      end: dayOf(2026, 11, 31),
      pauses: [wholeMonth(2, 31), wholeMonth(3, 30)],
    })
  })

  it('does not mind the order of the months', () => {
    expect(periodOf([month(5), month(1)], DECEMBER).start).toBe(dayOf(2026, 1, 1))
  })
})
