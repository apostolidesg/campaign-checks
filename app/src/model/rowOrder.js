import { LOCALE } from '../constants/format.js'
import { RANK, STOPPED_STATUSES } from '../constants/order.js'
import { STATUS_PENDING } from '../constants/sheet.js'

export function rankOf(status) {
  if (STOPPED_STATUSES.includes(status)) return RANK.STOPPED
  if (status === STATUS_PENDING) return RANK.PENDING
  return RANK.RUNNING
}

function byStart(first, second) {
  if (first.start === second.start) return 0
  if (first.start === null) return 1
  if (second.start === null) return -1
  return first.start - second.start
}

export function orderRows(rows) {
  return rows.toSorted(
    (first, second) =>
      rankOf(first.status) - rankOf(second.status) ||
      byStart(first, second) ||
      first.plan.localeCompare(second.plan, LOCALE),
  )
}
