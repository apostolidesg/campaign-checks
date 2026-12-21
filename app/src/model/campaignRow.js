import { COST_VS_DAYS_FLOOR, PACE_CHECKS, WARNING_TOO_HIGH, WARNING_TOO_LOW } from '../constants/rules.js'
import { COUNTRY, DASH, PLAN_TYPE, PLATFORM, STATUS_ENDED, STATUS_PENDING } from '../constants/sheet.js'
import { dayAfter, daysBetween, pausedDaysBefore } from '../util/days.js'

const isNumber = (value) => typeof value === 'number'

function statusOf({ start, end, status }, today) {
  if (start === null) return status
  if (today < start) return STATUS_PENDING
  if (end !== null && today > end) return STATUS_ENDED
  return status
}

function daysOf({ start, end, pauses = [] }, status, today) {
  const isEnded = status === STATUS_ENDED
  const isPending = status === STATUS_PENDING
  const hasPeriod = start !== null && end !== null
  const totalDays = hasPeriod ? daysBetween(start, dayAfter(end)) - pausedDaysBefore(pauses, dayAfter(end)) : null

  let daysUtd = null
  if (start !== null) daysUtd = isEnded || isPending ? DASH : daysBetween(start, today) - pausedDaysBefore(pauses, today)

  if (totalDays === null || daysUtd === null) return { totalDays, daysUtd, daysPercent: null, daysLeft: null }
  if (isEnded) return { totalDays, daysUtd, daysPercent: 1, daysLeft: 0 }
  if (isPending) return { totalDays, daysUtd, daysPercent: 0, daysLeft: totalDays }
  return { totalDays, daysUtd, daysPercent: daysUtd / totalDays, daysLeft: totalDays - daysUtd }
}

function ratio(part, whole) {
  return part === null || whole === null || whole === 0 ? null : part / whole
}

function dailyLeftSpendOf(budgetLeft, daysLeft) {
  if (budgetLeft === null || daysLeft === null) return null
  return daysLeft <= 0 ? DASH : budgetLeft / daysLeft
}

function isOffPace(percent, daysPercent) {
  if (!isNumber(percent) || !isNumber(daysPercent) || daysPercent <= 0) return false
  return percent < daysPercent * WARNING_TOO_LOW || percent > daysPercent * WARNING_TOO_HIGH
}

export function computeRow(row, typed, today) {
  const totalTarget = typed?.totalTarget ?? null
  const totalCost = typed?.totalCost ?? null
  const kpi = typed?.kpi ?? row.defaultKpi
  const targetUtd = row.reachedByKpi[kpi] ?? null
  const { costUtd } = row

  const status = statusOf(row, today)
  const days = daysOf(row, status, today)

  const targetPercent = ratio(targetUtd, totalTarget)
  const costPercent = ratio(costUtd, totalCost)
  const budgetLeft = totalCost === null || costUtd === null ? null : totalCost - costUtd

  const computed = {
    platform: PLATFORM,
    type: PLAN_TYPE,
    country: COUNTRY,
    plan: row.campaign,
    kpi,
    start: row.start,
    end: row.end,
    ...days,
    status,
    totalTarget,
    targetUtd,
    targetPercent,
    totalCost,
    dailySpend: ratio(totalCost, days.totalDays),
    costUtd,
    costPercent,
    budgetLeft,
    dailyLeftSpend: dailyLeftSpendOf(budgetLeft, days.daysLeft),
    costVsTarget: costPercent === null || targetPercent === null ? null : costPercent <= targetPercent,
    costVsDays: costPercent === null || days.daysPercent === null ? null : costPercent >= days.daysPercent * COST_VS_DAYS_FLOOR,
  }

  const warnings = PACE_CHECKS
    .filter((check) => isOffPace(computed[check.percent], days.daysPercent))
    .flatMap((check) => [check.percent, check.total])

  return { ...computed, warnings }
}
