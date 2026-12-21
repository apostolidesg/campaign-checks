import { KPI_NAMES, ROW_KEY_SEPARATOR } from '../constants/kpis.js'
import { computeRow } from './campaignRow.js'

export function planOf(typed, defaultKpi) {
  const kpis = typed?.kpis ?? [typed?.kpi ?? defaultKpi]
  const keptTarget = typed?.totalTarget ?? null
  const targetByKpi = typed?.targetByKpi ?? (keptTarget === null ? {} : { [kpis[0]]: keptTarget })
  return { totalCost: typed?.totalCost ?? null, kpis, targetByKpi }
}

export function kpiRowsOf(campaign, typed, today) {
  const { totalCost, kpis, targetByKpi } = planOf(typed, campaign.defaultKpi)
  const kpisToAdd = KPI_NAMES.filter((kpi) => !kpis.includes(kpi))

  return kpis.map((kpi, index) => ({
    ...computeRow(campaign, { totalCost, totalTarget: targetByKpi[kpi] ?? null, kpi }, today),
    campaign: campaign.campaign,
    rowKey: `${campaign.campaign}${ROW_KEY_SEPARATOR}${kpi}`,
    canHide: kpis.length > 1,
    continuesBelow: index < kpis.length - 1,
    kpisToAdd: index === kpis.length - 1 ? kpisToAdd : [],
  }))
}

export function withTyped(typed, defaultKpi, { kpi, key, value }) {
  const plan = planOf(typed, defaultKpi)
  if (key === 'totalTarget') return { ...plan, targetByKpi: { ...plan.targetByKpi, [kpi]: value } }
  return { ...plan, [key]: value }
}

export function withKpiAdded(typed, defaultKpi, kpi) {
  const plan = planOf(typed, defaultKpi)
  return plan.kpis.includes(kpi) ? plan : { ...plan, kpis: [...plan.kpis, kpi] }
}

export function withKpiHidden(typed, defaultKpi, kpi) {
  const plan = planOf(typed, defaultKpi)
  if (plan.kpis.length === 1) return plan
  return { ...plan, kpis: plan.kpis.filter((shown) => shown !== kpi) }
}
