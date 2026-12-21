import { describe, expect, it } from 'vitest'
import { computeRow } from '../../model/campaignRow.js'
import { dayOf } from '../../util/days.js'

describe('the check of cost against days', () => {
  const halfway = dayOf(2026, 1, 20)
  const row = { campaign: 'Demo', status: 'Eligible', start: dayOf(2026, 0, 1), end: dayOf(2026, 3, 10), defaultKpi: 'Clicks', reachedByKpi: { Clicks: 100 }, costUtd: 45 }

  it('is TRUE when Cost % reaches 90% of Days %', () => {
    const computed = computeRow(row, { totalCost: 100 }, halfway)
    expect(computed.daysPercent).toBe(0.5)
    expect(computed.costPercent).toBe(0.45)
    expect(computed.costVsDays).toBe(true)
  })

  it('is FALSE when Cost % is under 90% of Days %', () => {
    const computed = computeRow({ ...row, costUtd: 44.99 }, { totalCost: 100 }, halfway)
    expect(computed.costVsDays).toBe(false)
  })

  it('stays empty without a typed Total Cost', () => {
    expect(computeRow(row, {}, halfway).costVsDays).toBeNull()
  })

  it('stays empty without dates', () => {
    const computed = computeRow({ ...row, start: null, end: null }, { totalCost: 100 }, halfway)
    expect(computed.costVsDays).toBeNull()
  })
})

describe('the KPI of a row', () => {
  const today = dayOf(2026, 11, 20)
  const row = {
    campaign: 'Demo video',
    status: 'Eligible',
    start: dayOf(2026, 0, 1),
    end: dayOf(2026, 11, 31),
    defaultKpi: 'Views',
    reachedByKpi: { Clicks: 476, Impressions: 362320, Views: 188646 },
    costUtd: 766.03,
  }

  it('counts the KPI that the campaign type gives when nothing is chosen', () => {
    const computed = computeRow(row, { totalTarget: 100000 }, today)
    expect(computed.kpi).toBe('Views')
    expect(computed.targetUtd).toBe(188646)
    expect(computed.targetPercent).toBe(1.88646)
  })

  it('counts the KPI chosen by hand', () => {
    const computed = computeRow(row, { kpi: 'Clicks', totalTarget: 952 }, today)
    expect(computed.kpi).toBe('Clicks')
    expect(computed.targetUtd).toBe(476)
    expect(computed.targetPercent).toBe(0.5)
  })

  it('leaves Target UTD empty when the export has no numbers for the KPI', () => {
    const withoutViews = { ...row, reachedByKpi: { Clicks: 476, Impressions: 362320, Views: null } }
    const computed = computeRow(withoutViews, { totalTarget: 100000 }, today)
    expect(computed.targetUtd).toBeNull()
    expect(computed.targetPercent).toBeNull()
  })
})

describe('a row with unusual input', () => {
  const today = dayOf(2026, 11, 20)
  const row = { campaign: 'Demo', status: 'Eligible', start: dayOf(2026, 0, 1), end: dayOf(2026, 11, 31), defaultKpi: 'Clicks', reachedByKpi: { Clicks: 100 }, costUtd: 50 }

  it('leaves the percentages empty when a typed total is zero', () => {
    const computed = computeRow(row, { totalTarget: 0, totalCost: 0 }, today)
    expect(computed.targetPercent).toBeNull()
    expect(computed.costPercent).toBeNull()
    expect(computed.costVsTarget).toBeNull()
    expect(computed.warnings).toEqual([])
  })

  it('leaves the totals of days empty when there is no end date', () => {
    const computed = computeRow({ ...row, end: null }, {}, today)
    expect(computed.totalDays).toBeNull()
    expect(computed.daysUtd).toBe(353)
    expect(computed.daysPercent).toBeNull()
    expect(computed.daysLeft).toBeNull()
    expect(computed.status).toBe('Eligible')
  })
})

describe('the days of a campaign that paused', () => {
  const wholeMonth = (monthIndex, lastDay) => ({ start: dayOf(2026, monthIndex, 1), end: dayOf(2026, monthIndex, lastDay) })
  const summerPause = [wholeMonth(6, 31), wholeMonth(7, 31)]
  const alwaysOn = {
    campaign: 'Demo always on',
    status: 'Eligible',
    defaultKpi: 'Clicks',
    reachedByKpi: { Clicks: 100 },
    costUtd: 50,
    start: dayOf(2026, 0, 1),
    end: dayOf(2026, 11, 31),
    pauses: summerPause,
  }
  const daysOn = (row, today) => {
    const { totalDays, daysUtd, daysPercent, daysLeft, status } = computeRow(row, undefined, today)
    return { totalDays, daysUtd, daysPercent, daysLeft, status }
  }

  it('leaves the paused months out of the total and out of the days so far', () => {
    expect(daysOn(alwaysOn, dayOf(2026, 11, 21))).toEqual({
      totalDays: 303,
      daysUtd: 292,
      daysPercent: 292 / 303,
      daysLeft: 11,
      status: 'Eligible',
    })
  })

  it('counts as before until the pause comes', () => {
    expect(daysOn(alwaysOn, dayOf(2026, 2, 1)).daysUtd).toBe(59)
    expect(daysOn(alwaysOn, dayOf(2026, 6, 1)).daysUtd).toBe(181)
  })

  it('stands still while the campaign is paused', () => {
    expect(daysOn(alwaysOn, dayOf(2026, 6, 15)).daysUtd).toBe(181)
    expect(daysOn(alwaysOn, dayOf(2026, 8, 1)).daysUtd).toBe(181)
    expect(daysOn(alwaysOn, dayOf(2026, 8, 2)).daysUtd).toBe(182)
  })

  it('still ends as before when the period is over', () => {
    const twoFlights = { ...alwaysOn, start: dayOf(2026, 5, 1), end: dayOf(2026, 8, 30) }

    expect(daysOn(twoFlights, dayOf(2026, 11, 21))).toEqual({
      totalDays: 60,
      daysUtd: '-',
      daysPercent: 1,
      daysLeft: 0,
      status: 'Ended',
    })
  })
})
