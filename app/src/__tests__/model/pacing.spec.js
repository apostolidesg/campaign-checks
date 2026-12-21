import { describe, expect, it } from 'vitest'
import { PACE, RESULT } from '../../constants/pacing.js'
import { campaignGroups, paceOf, resultOf } from '../../model/pacing.js'

const kpiRow = (campaign, kpi, extra = {}) => ({
  campaign,
  plan: campaign,
  kpi,
  rowKey: `${campaign} · ${kpi}`,
  status: 'Eligible',
  warnings: [],
  canHide: false,
  kpisToAdd: [],
  totalCost: 1000,
  costUtd: 400,
  budgetLeft: 600,
  costVsDays: true,
  costVsTarget: true,
  ...extra,
})

describe('paceOf', () => {
  it('says the budget is on pace or spends slowly, from the Cost% / DAYS % check', () => {
    expect(paceOf(kpiRow('A', 'Clicks'))).toBe(PACE.ON)
    expect(paceOf(kpiRow('A', 'Clicks', { costVsDays: false }))).toBe(PACE.SLOW)
  })

  it('says the budget is passed when nothing is left, before anything else', () => {
    expect(paceOf(kpiRow('A', 'Clicks', { budgetLeft: -10 }))).toBe(PACE.OVER)
  })

  it('says nothing while there is no Total Cost', () => {
    expect(paceOf(kpiRow('A', 'Clicks', { costVsDays: null, budgetLeft: null }))).toBeNull()
  })
})

describe('resultOf', () => {
  it('says the target is ahead of or behind the cost, from the COST% / TARGET % check', () => {
    expect(resultOf(kpiRow('A', 'Clicks'))).toBe(RESULT.AHEAD)
    expect(resultOf(kpiRow('A', 'Clicks', { costVsTarget: false }))).toBe(RESULT.BEHIND)
    expect(resultOf(kpiRow('A', 'Clicks', { costVsTarget: null }))).toBeNull()
  })
})

describe('campaignGroups', () => {
  it('puts the KPI rows of a campaign under one campaign, in the order given', () => {
    const rows = [kpiRow('A', 'Clicks'), kpiRow('A', 'Views', { kpisToAdd: ['Impressions'] }), kpiRow('B', 'Clicks')]
    const groups = campaignGroups(rows)

    expect(groups.map((group) => [group.campaign, group.kpis.map((kpi) => kpi.kpi)])).toEqual([
      ['A', ['Clicks', 'Views']],
      ['B', ['Clicks']],
    ])
    expect(groups[0].kpisToAdd).toEqual(['Impressions'])
  })

  it('keeps the budget once per campaign and the result once per KPI', () => {
    const rows = [kpiRow('A', 'Clicks'), kpiRow('A', 'Views', { costVsTarget: false })]
    const [group] = campaignGroups(rows)

    expect(group.pace).toBe(PACE.ON)
    expect(group.totalCost).toBe(1000)
    expect(group.kpis.map((kpi) => kpi.result)).toEqual([RESULT.AHEAD, RESULT.BEHIND])
  })

  it('marks a total that looks off, as the orange cells do', () => {
    const rows = [kpiRow('A', 'Clicks', { warnings: ['costPercent', 'totalCost', 'targetPercent', 'totalTarget'] })]
    const [group] = campaignGroups(rows)

    expect(group.isCostOff).toBe(true)
    expect(group.kpis[0].isTargetOff).toBe(true)
  })
})
