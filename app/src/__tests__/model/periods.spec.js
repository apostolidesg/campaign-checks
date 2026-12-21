import { describe, expect, it } from 'vitest'
import { periodOfDays, periodOfMonths } from '../../model/periods.js'
import { dayOf } from '../../util/days.js'

const month = (monthIndex) => dayOf(2026, monthIndex, 1)
const wholeMonth = (monthIndex, lastDay) => ({ start: month(monthIndex), end: dayOf(2026, monthIndex, lastDay) })
const DECEMBER = month(11)

describe('the period of a campaign, from the months it was active', () => {
  it('runs to the end of the year while the campaign is still active in the latest month', () => {
    const allButSummer = [0, 1, 2, 3, 4, 5, 8, 9, 10, 11].map(month)

    expect(periodOfMonths(allButSummer, DECEMBER)).toEqual({
      start: dayOf(2026, 0, 1),
      end: dayOf(2026, 11, 31),
      pauses: [wholeMonth(6, 31), wholeMonth(7, 31)],
    })
  })

  it('ends with the last active month when the campaign stopped earlier', () => {
    expect(periodOfMonths([month(1), month(3), month(5)], DECEMBER)).toEqual({
      start: dayOf(2026, 1, 1),
      end: dayOf(2026, 5, 30),
      pauses: [wholeMonth(2, 31), wholeMonth(4, 31)],
    })
  })

  it('has no pause when it ran one month only', () => {
    expect(periodOfMonths([month(3)], DECEMBER)).toEqual({ start: dayOf(2026, 3, 1), end: dayOf(2026, 3, 30), pauses: [] })
  })

  it('counts a campaign as running when the report itself stops in that month', () => {
    expect(periodOfMonths([month(1), month(4)], month(4))).toEqual({
      start: dayOf(2026, 1, 1),
      end: dayOf(2026, 11, 31),
      pauses: [wholeMonth(2, 31), wholeMonth(3, 30)],
    })
  })

  it('does not mind the order of the months', () => {
    expect(periodOfMonths([month(5), month(1)], DECEMBER).start).toBe(dayOf(2026, 1, 1))
  })
})

describe('the period of a campaign, from the days it was active', () => {
  const days = (monthIndex, first, last) => Array.from({ length: last - first + 1 }, (_, offset) => dayOf(2026, monthIndex, first + offset))
  const REPORT_END = dayOf(2026, 11, 20)
  const WEEK = 7

  it('starts on the first active day and ends on the last one when the campaign stopped', () => {
    const twoFlights = [...days(5, 18, 30), ...days(8, 9, 30)]

    expect(periodOfDays(twoFlights, REPORT_END, WEEK)).toEqual({
      start: dayOf(2026, 5, 18),
      end: dayOf(2026, 8, 30),
      pauses: [{ start: dayOf(2026, 6, 1), end: dayOf(2026, 8, 8) }],
    })
  })

  it('runs to the end of the year while the campaign is active on the last day of the report', () => {
    expect(periodOfDays(days(11, 3, 20), REPORT_END, WEEK)).toEqual({
      start: dayOf(2026, 11, 3),
      end: dayOf(2026, 11, 31),
      pauses: [],
    })
  })

  it('does not call six quiet days a pause', () => {
    const withShortGap = [...days(1, 1, 10), ...days(1, 17, 28)]

    expect(periodOfDays(withShortGap, REPORT_END, WEEK).pauses).toEqual([])
  })

  it('calls seven quiet days in a row a pause', () => {
    const withWeekGap = [...days(1, 1, 10), ...days(1, 18, 28)]

    expect(periodOfDays(withWeekGap, REPORT_END, WEEK).pauses).toEqual([{ start: dayOf(2026, 1, 11), end: dayOf(2026, 1, 17) }])
  })

  it('still counts as running after six quiet days at the end of the report', () => {
    expect(periodOfDays(days(11, 1, 14), REPORT_END, WEEK).end).toBe(dayOf(2026, 11, 31))
  })

  it('has ended after seven quiet days at the end of the report', () => {
    expect(periodOfDays(days(11, 1, 13), REPORT_END, WEEK).end).toBe(dayOf(2026, 11, 13))
  })

  it('goes by the number of quiet days it is given', () => {
    const withWeekGap = [...days(1, 1, 10), ...days(1, 18, 28)]

    expect(periodOfDays(withWeekGap, REPORT_END, 10).pauses).toEqual([])
    expect(periodOfDays(withWeekGap, REPORT_END, 3).pauses).toEqual([{ start: dayOf(2026, 1, 11), end: dayOf(2026, 1, 17) }])
    expect(periodOfDays(days(11, 1, 13), REPORT_END, 10).end).toBe(dayOf(2026, 11, 31))
    expect(periodOfDays(days(11, 1, 17), REPORT_END, 3).end).toBe(dayOf(2026, 11, 17))
  })

  it('is a single day when the campaign was active once', () => {
    expect(periodOfDays([dayOf(2026, 3, 30)], REPORT_END, WEEK)).toEqual({
      start: dayOf(2026, 3, 30),
      end: dayOf(2026, 3, 30),
      pauses: [],
    })
  })

  it('does not mind the order of the days', () => {
    expect(periodOfDays([dayOf(2026, 1, 3), dayOf(2026, 1, 1), dayOf(2026, 1, 2)], REPORT_END, WEEK).start).toBe(dayOf(2026, 1, 1))
  })
})
