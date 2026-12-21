import { describe, expect, it } from 'vitest'
import { kpiRowsOf, planOf, withKpiAdded, withKpiHidden, withTyped } from '../../model/kpiRows.js'
import { dayOf } from '../../util/days.js'

const today = dayOf(2026, 11, 21)
const campaign = {
  campaign: 'Demo | Display',
  status: 'Eligible',
  defaultKpi: 'Impressions',
  start: dayOf(2026, 0, 1),
  end: dayOf(2026, 11, 31),
  pauses: [],
  costUtd: 500,
  reachedByKpi: { Clicks: 120, Impressions: 40000, Views: 0 },
}

describe('planOf', () => {
  it('starts with the KPI of the campaign type and nothing typed', () => {
    expect(planOf(undefined, 'Impressions')).toEqual({ totalCost: null, kpis: ['Impressions'], targetByKpi: {} })
  })

  it('reads what was kept before KPIs had rows: one KPI and one target', () => {
    expect(planOf({ kpi: 'Clicks', totalTarget: 900, totalCost: 300 }, 'Impressions')).toEqual({
      totalCost: 300,
      kpis: ['Clicks'],
      targetByKpi: { Clicks: 900 },
    })
  })
})

describe('kpiRowsOf', () => {
  it('gives one row per KPI, each with its own target and what it reached', () => {
    const typed = { totalCost: 1000, kpis: ['Impressions', 'Clicks'], targetByKpi: { Impressions: 80000, Clicks: 300 } }
    const rows = kpiRowsOf(campaign, typed, today)

    expect(rows.map((row) => [row.kpi, row.totalTarget, row.targetUtd])).toEqual([
      ['Impressions', 80000, 40000],
      ['Clicks', 300, 120],
    ])
  })

  it('shows the one Total Cost of the campaign on every KPI row', () => {
    const rows = kpiRowsOf(campaign, { totalCost: 1000, kpis: ['Impressions', 'Clicks'] }, today)

    expect(rows.map((row) => row.totalCost)).toEqual([1000, 1000])
  })

  it('says which rows can be hidden and which KPIs are left to add', () => {
    const one = kpiRowsOf(campaign, undefined, today)
    const two = kpiRowsOf(campaign, { kpis: ['Impressions', 'Clicks'] }, today)

    expect(one[0].canHide).toBe(false)
    expect(one[0].kpisToAdd).toEqual(['Clicks', 'Views'])
    expect(two.map((row) => row.canHide)).toEqual([true, true])
    expect(two.map((row) => row.kpisToAdd)).toEqual([[], ['Views']])
  })

  it('gives every row a key of its own', () => {
    const rows = kpiRowsOf(campaign, { kpis: ['Impressions', 'Clicks'] }, today)

    expect(new Set(rows.map((row) => row.rowKey)).size).toBe(2)
  })
})

describe('changes', () => {
  it('keeps a target per KPI and one cost per campaign', () => {
    let typed = withTyped(undefined, 'Impressions', { kpi: 'Impressions', key: 'totalTarget', value: 80000 })
    typed = withTyped(typed, 'Impressions', { kpi: 'Impressions', key: 'totalCost', value: 1000 })

    expect(planOf(typed, 'Impressions')).toEqual({ totalCost: 1000, kpis: ['Impressions'], targetByKpi: { Impressions: 80000 } })
  })

  it('adds a KPI at the end and hides one, keeping its target for when it comes back', () => {
    let typed = withTyped(undefined, 'Impressions', { kpi: 'Impressions', key: 'totalTarget', value: 80000 })
    typed = withKpiAdded(typed, 'Impressions', 'Clicks')
    typed = withKpiHidden(typed, 'Impressions', 'Impressions')

    expect(planOf(typed, 'Impressions').kpis).toEqual(['Clicks'])
    expect(planOf(withKpiAdded(typed, 'Impressions', 'Impressions'), 'Impressions').targetByKpi.Impressions).toBe(80000)
  })

  it('never hides the last KPI of a campaign', () => {
    expect(planOf(withKpiHidden(undefined, 'Impressions', 'Impressions'), 'Impressions').kpis).toEqual(['Impressions'])
  })
})
