import { formatCell } from '../util/format.js'

function isSameOnEveryRow(rows, key) {
  return rows.length > 0 && rows.every((row) => row[key] === rows[0][key])
}

function groupSpans(groups, shownColumns, stickyKey) {
  const spans = groups
    .map((group) => ({ ...group, span: shownColumns.filter((column) => column.group === group.key).length }))
    .filter((group) => group.span > 0)
  const [first, ...rest] = spans
  if (shownColumns[0]?.key !== stickyKey || !first) return spans

  const stickyPart = { ...first, span: 1, isSticky: true }
  const otherPart = { key: `${first.key}-rest`, label: '', span: first.span - 1 }
  return [stickyPart, ...(otherPart.span > 0 ? [otherPart] : []), ...rest]
}

export function tableLayout(rows, { columns, groups, sharedKeys, stickyKey }) {
  const sharedColumns = columns.filter((column) => sharedKeys.includes(column.key) && isSameOnEveryRow(rows, column.key))
  const shownColumns = columns
    .filter((column) => !sharedColumns.includes(column))
    .map((column, index, shown) => ({ ...column, startsGroup: index > 0 && column.group !== shown[index - 1].group }))

  return {
    columns: shownColumns,
    groups: groupSpans(groups, shownColumns, stickyKey),
    shared: sharedColumns.map((column) => ({
      key: column.key,
      header: column.header,
      text: formatCell(rows[0][column.key], column.kind),
    })),
  }
}
