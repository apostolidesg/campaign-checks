import { BYTE_ORDER_MARK } from '../constants/csv.js'
import { CAMPAIGN_COLUMN, REQUIRED_COLUMNS, TOTAL_PREFIX } from '../constants/googleAds.js'
import { parseCsv } from '../util/csv.js'

const hasContent = (cells) => cells.some((cell) => cell.trim() !== '')
const isTotal = (cells) => cells.some((cell) => cell.startsWith(TOTAL_PREFIX))

export function readReport(text) {
  const lines = parseCsv(text.replace(BYTE_ORDER_MARK, '')).filter(hasContent)
  const headerIndex = lines.findIndex((cells) => cells.includes(CAMPAIGN_COLUMN))
  if (headerIndex === -1) return null

  const header = lines[headerIndex]
  if (!REQUIRED_COLUMNS.every((column) => header.includes(column))) return null

  const rows = lines
    .slice(headerIndex + 1)
    .filter((cells) => !isTotal(cells))
    .map((cells) => Object.fromEntries(header.map((name, column) => [name, cells[column] ?? ''])))
  if (rows.length === 0) return null

  const period = headerIndex > 0 ? lines[headerIndex - 1].join(',').trim() : ''
  return { period, rows }
}
