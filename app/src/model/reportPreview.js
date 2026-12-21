import { PREVIEW_COLUMNS, TIME_COLUMNS } from '../constants/googleAds.js'
import { readReport } from './readReport.js'

export function reportPreview(text, rowCount) {
  const report = readReport(text)
  if (report === null) return null

  const present = Object.keys(report.rows[0])
  const columns = [...TIME_COLUMNS, ...PREVIEW_COLUMNS].filter((column) => present.includes(column))
  return {
    columns,
    rows: report.rows.slice(0, rowCount).map((row) => columns.map((column) => row[column])),
    rowCount: report.rows.length,
  }
}
