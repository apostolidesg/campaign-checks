import { PACE, RESULT } from '../constants/pacing.js'

export function paceOf(row) {
  if (typeof row.budgetLeft === 'number' && row.budgetLeft < 0) return PACE.OVER
  if (row.costVsDays === null) return null
  return row.costVsDays ? PACE.ON : PACE.SLOW
}

export function resultOf(row) {
  if (row.costVsTarget === null) return null
  return row.costVsTarget ? RESULT.AHEAD : RESULT.BEHIND
}

function kpiOf(row) {
  return {
    rowKey: row.rowKey,
    kpi: row.kpi,
    totalTarget: row.totalTarget,
    targetUtd: row.targetUtd,
    targetPercent: row.targetPercent,
    canHide: row.canHide,
    isTargetOff: row.warnings.includes('targetPercent'),
    result: resultOf(row),
  }
}

function groupOf(row) {
  return {
    campaign: row.campaign,
    plan: row.plan,
    status: row.status,
    start: row.start,
    end: row.end,
    totalDays: row.totalDays,
    daysUtd: row.daysUtd,
    daysPercent: row.daysPercent,
    daysLeft: row.daysLeft,
    totalCost: row.totalCost,
    costUtd: row.costUtd,
    costPercent: row.costPercent,
    budgetLeft: row.budgetLeft,
    dailyLeftSpend: row.dailyLeftSpend,
    isCostOff: row.warnings.includes('costPercent'),
    pace: paceOf(row),
    kpis: [],
    kpisToAdd: [],
  }
}

export function campaignGroups(rows) {
  const groups = []
  for (const row of rows) {
    if (groups.at(-1)?.campaign !== row.campaign) groups.push(groupOf(row))
    const group = groups.at(-1)
    group.kpis.push(kpiOf(row))
    group.kpisToAdd = row.kpisToAdd
  }
  return groups
}
