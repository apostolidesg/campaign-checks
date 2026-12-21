import { COLUMNS, PLAN_KEY } from '../constants/columns.js'
import { MILLISECONDS_IN_DAY } from '../constants/dates.js'
import {
  ALIGN_CENTER,
  ALIGN_LEFT,
  DATE_KIND,
  EXCEL_DAY_ZERO,
  EXPORT_FILE_EXTENSION,
  EXPORT_FILE_START,
  FORMAT_BY_KIND,
  ISO_DATE_LENGTH,
  WARNING_FILL,
  WIDTH_PADDING,
} from '../constants/workbook.js'
import { formatCell } from '../util/format.js'

function headerCell(column) {
  return { value: column.header, isBold: true, align: ALIGN_CENTER }
}

function bodyCell(row, column) {
  const value = row[column.key]
  if (value === null) return null

  const cell = { value, align: ALIGN_CENTER }
  if (typeof value === 'number') {
    cell.format = FORMAT_BY_KIND[column.kind]
    if (column.kind === DATE_KIND) cell.value = (value - EXCEL_DAY_ZERO) / MILLISECONDS_IN_DAY
  }
  if (column.key === PLAN_KEY) {
    cell.isBold = true
    cell.align = ALIGN_LEFT
  }
  if (row.warnings.includes(column.key)) cell.fill = WARNING_FILL
  return cell
}

function widthOf(column, rows) {
  const texts = [column.header, ...rows.map((row) => formatCell(row[column.key], column.kind))]
  return Math.max(...texts.map((text) => text.length)) + WIDTH_PADDING
}

function sheetOf({ name, rows }) {
  return {
    name,
    columnWidths: COLUMNS.map((column) => widthOf(column, rows)),
    rows: [COLUMNS.map(headerCell), ...rows.map((row) => COLUMNS.map((column) => bodyCell(row, column)))],
  }
}

export function buildWorkbook(sheets, activeSheetName) {
  return {
    activeSheetIndex: sheets.findIndex((sheet) => sheet.name === activeSheetName),
    sheets: sheets.map(sheetOf),
  }
}

export function exportFileName(day) {
  return `${EXPORT_FILE_START}${new Date(day).toISOString().slice(0, ISO_DATE_LENGTH)}${EXPORT_FILE_EXTENSION}`
}
