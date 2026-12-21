import { describe, expect, it } from 'vitest'
import { orderRows } from '../../model/rowOrder.js'

const row = (plan, status, start) => ({ plan, status, start })
const plansOf = (rows) => rows.map((each) => each.plan)

describe('orderRows', () => {
  it('puts running campaigns first, then the ones not started, then the stopped ones', () => {
    const rows = [row('A', 'Ended', 1), row('B', 'Pending', 9), row('C', 'Eligible', 5), row('D', 'Paused', 2), row('E', 'Removed', 3)]

    expect(plansOf(orderRows(rows))).toEqual(['C', 'B', 'A', 'D', 'E'])
  })

  it('orders by start date inside each group, campaigns without a date last', () => {
    const rows = [row('A', 'Eligible', 30), row('B', 'Eligible (Limited)', null), row('C', 'Eligible', 10)]

    expect(plansOf(orderRows(rows))).toEqual(['C', 'A', 'B'])
  })

  it('orders by name when the start is the same', () => {
    const rows = [row('YT | Views', 'Eligible', 1), row('AW | Search', 'Eligible', 1)]

    expect(plansOf(orderRows(rows))).toEqual(['AW | Search', 'YT | Views'])
  })

  it('leaves the rows it was given as they were', () => {
    const rows = [row('B', 'Ended', 1), row('A', 'Eligible', 1)]
    orderRows(rows)

    expect(plansOf(rows)).toEqual(['B', 'A'])
  })
})
