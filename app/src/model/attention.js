import { REASON, REASON_ORDER } from '../constants/attention.js'
import { RANK } from '../constants/order.js'
import { PACE, RESULT } from '../constants/pacing.js'
import { campaignGroups } from './pacing.js'
import { rankOf } from './rowOrder.js'

const kpisWhere = (group, test) => group.kpis.filter(test).map((each) => each.kpi)

function reasonsOf(group) {
  const behind = kpisWhere(group, (each) => each.result === RESULT.BEHIND)
  const noTarget = kpisWhere(group, (each) => each.totalTarget === null)
  const found = [
    group.pace === PACE.OVER && { ...REASON.OVER_BUDGET },
    behind.length > 0 && { ...REASON.BEHIND, kpis: behind },
    group.pace === PACE.SLOW && { ...REASON.SLOW },
    group.totalCost === null && { ...REASON.NO_BUDGET },
    noTarget.length > 0 && { ...REASON.NO_TARGET, kpis: noTarget },
  ]
  return found.filter(Boolean)
}

const worstOf = (item) => REASON_ORDER.findIndex((reason) => reason.key === item.reasons[0].key)

export function attentionOf(rows) {
  const running = campaignGroups(rows).filter((group) => rankOf(group.status) === RANK.RUNNING)
  const items = running
    .map((group) => ({ campaign: group.campaign, plan: group.plan, reasons: reasonsOf(group) }))
    .filter((item) => item.reasons.length > 0)
    .toSorted((first, second) => worstOf(first) - worstOf(second))

  const counts = REASON_ORDER.map((reason) => ({
    ...reason,
    count: items.filter((item) => item.reasons.some((each) => each.key === reason.key)).length,
  })).filter((reason) => reason.count > 0)

  return { runningCount: running.length, items, counts }
}
