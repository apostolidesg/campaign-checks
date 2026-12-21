import { describe, expect, it } from 'vitest'
import { tableLayout } from '../../model/tableLayout.js'

const columns = [
  { key: 'platform', header: 'Platform', kind: 'text', group: 'campaign' },
  { key: 'plan', header: 'Plan', kind: 'text', group: 'campaign' },
  { key: 'start', header: 'Start date', kind: 'date', group: 'time' },
  { key: 'end', header: 'End date', kind: 'date', group: 'time' },
  { key: 'totalCost', header: 'Total Cost', kind: 'money', group: 'cost' },
]
const groups = [
  { key: 'campaign', label: 'Καμπάνια' },
  { key: 'time', label: 'Χρόνος' },
  { key: 'cost', label: 'Κόστος' },
]
const layoutOf = (rows) => tableLayout(rows, { columns, groups, sharedKeys: ['platform'], stickyKey: 'plan' })

describe('tableLayout', () => {
  it('takes a column out of the table when every row has the same value, and names it once', () => {
    const layout = layoutOf([{ platform: 'Google' }, { platform: 'Google' }])

    expect(layout.columns.map((column) => column.key)).toEqual(['plan', 'start', 'end', 'totalCost'])
    expect(layout.shared).toEqual([{ key: 'platform', header: 'Platform', text: 'Google' }])
  })

  it('keeps the column when the rows differ', () => {
    const layout = layoutOf([{ platform: 'Google' }, { platform: 'Meta' }])

    expect(layout.columns[0].key).toBe('platform')
    expect(layout.shared).toEqual([])
  })

  it('keeps every column when there are no rows', () => {
    expect(layoutOf([]).columns).toHaveLength(columns.length)
  })

  it('spans each group over its columns and marks where a group starts', () => {
    const layout = layoutOf([{ platform: 'Google' }])

    expect(layout.groups).toEqual([
      { key: 'campaign', label: 'Καμπάνια', span: 1, isSticky: true },
      { key: 'time', label: 'Χρόνος', span: 2 },
      { key: 'cost', label: 'Κόστος', span: 1 },
    ])
    expect(layout.columns.map((column) => column.startsGroup)).toEqual([false, true, false, true])
  })

  it('gives the sticky first column a group cell of its own, so the label stays in view', () => {
    const layout = tableLayout([{ platform: 'Google' }], {
      columns: [...columns.slice(0, 2), { key: 'kpi', header: 'KPI', kind: 'text', group: 'campaign' }, ...columns.slice(2)],
      groups,
      sharedKeys: ['platform'],
      stickyKey: 'plan',
    })

    expect(layout.groups.slice(0, 2)).toEqual([
      { key: 'campaign', label: 'Καμπάνια', span: 1, isSticky: true },
      { key: 'campaign-rest', label: '', span: 1 },
    ])
  })
})
