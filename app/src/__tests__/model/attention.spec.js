import { describe, expect, it } from 'vitest'
import { REASON } from '../../constants/attention.js'
import { attentionOf } from '../../model/attention.js'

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
  totalTarget: 5000,
  costVsDays: true,
  costVsTarget: true,
  ...extra,
})

const keysOf = (item) => item.reasons.map((reason) => reason.key)

describe('attentionOf', () => {
  it('counts the running campaigns and leaves out the ones that are fine', () => {
    const attention = attentionOf([kpiRow('A', 'Clicks'), kpiRow('B', 'Clicks', { costVsDays: false })])

    expect(attention.runningCount).toBe(2)
    expect(attention.items.map((item) => item.campaign)).toEqual(['B'])
    expect(keysOf(attention.items[0])).toEqual([REASON.SLOW.key])
  })

  it('looks only at campaigns that run, not at ended, paused or pending ones', () => {
    const attention = attentionOf([
      kpiRow('Ended', 'Clicks', { status: 'Ended', costVsDays: false }),
      kpiRow('Paused', 'Clicks', { status: 'Paused', costVsDays: false }),
      kpiRow('Pending', 'Clicks', { status: 'Pending', totalCost: null }),
    ])

    expect(attention.runningCount).toBe(0)
    expect(attention.items).toEqual([])
  })

  it('names the KPIs that are behind the cost or have no target', () => {
    const attention = attentionOf([
      kpiRow('A', 'Clicks', { costVsTarget: false }),
      kpiRow('A', 'Views', { totalTarget: null, costVsTarget: null }),
    ])

    expect(attention.items[0].reasons).toEqual([
      { ...REASON.BEHIND, kpis: ['Clicks'] },
      { ...REASON.NO_TARGET, kpis: ['Views'] },
    ])
  })

  it('says a campaign has no budget, and nothing about its pace then', () => {
    const attention = attentionOf([
      kpiRow('A', 'Clicks', { totalCost: null, budgetLeft: null, costVsDays: null, costVsTarget: null }),
    ])

    expect(keysOf(attention.items[0])).toEqual([REASON.NO_BUDGET.key])
  })

  it('puts the worst first: past the budget, then behind, then slow, then missing plans', () => {
    const attention = attentionOf([
      kpiRow('Missing', 'Clicks', { totalTarget: null, costVsTarget: null }),
      kpiRow('Slow', 'Clicks', { costVsDays: false }),
      kpiRow('Over', 'Clicks', { budgetLeft: -5 }),
      kpiRow('Behind', 'Clicks', { costVsTarget: false }),
    ])

    expect(attention.items.map((item) => item.campaign)).toEqual(['Over', 'Behind', 'Slow', 'Missing'])
  })

  it('counts campaigns per reason, keeping only the reasons that happen', () => {
    const attention = attentionOf([
      kpiRow('A', 'Clicks', { costVsDays: false }),
      kpiRow('B', 'Clicks', { costVsDays: false, costVsTarget: false }),
      kpiRow('C', 'Clicks'),
    ])

    expect(attention.counts).toEqual([
      { ...REASON.BEHIND, count: 1 },
      { ...REASON.SLOW, count: 2 },
    ])
  })
})
