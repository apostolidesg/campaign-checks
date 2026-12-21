import {
  BOLD_FONT_ID,
  BOOLEAN_CELL,
  CODE_OF_LETTER_A,
  CONTENT_TYPE,
  CONTENT_TYPES_NAMESPACE,
  CONTENT_TYPES_PATH,
  FIRST_CUSTOM_FILL_ID,
  FIRST_CUSTOM_FORMAT_ID,
  FONT_NAME,
  FONT_SIZE,
  GENERAL_FORMAT_ID,
  LETTERS_IN_ALPHABET,
  NO_FILL_ID,
  PACKAGE_RELATIONS_NAMESPACE,
  PLAIN_FONT_ID,
  RELATION_TYPE,
  RELATIONS_CONTENT_TYPE,
  RELATIONSHIP_NAMESPACE,
  ROOT_RELATIONS_PATH,
  SHARED_STRINGS_FILE,
  SHEET_FILE_START,
  SPREADSHEET_NAMESPACE,
  STRING_CELL,
  STYLES_FILE,
  WORKBOOK_FILE,
  WORKBOOK_FOLDER,
  WORKBOOK_RELATIONS_FILE,
  XML_CONTENT_TYPE,
  XML_EXTENSION,
} from '../constants/xlsx.js'
import { XML_DECLARATION } from '../constants/xml.js'
import { escapeXml } from './xml.js'
import { zip } from './zip.js'

const encoder = new TextEncoder()

const relationId = (index) => `rId${index + 1}`
const sheetFile = (index) => `${SHEET_FILE_START}${index + 1}${XML_EXTENSION}`

function createIndex(firstKeys = []) {
  const indexByKey = new Map(firstKeys.map((key, index) => [key, index]))
  return {
    of(key) {
      if (!indexByKey.has(key)) indexByKey.set(key, indexByKey.size)
      return indexByKey.get(key)
    },
    keys: () => [...indexByKey.keys()],
  }
}

function lookKey({ format = null, isBold = false, align = null, fill = null }) {
  return JSON.stringify({ format, isBold, align, fill })
}

function createBook() {
  return {
    strings: createIndex(),
    stringCells: 0,
    looks: createIndex([lookKey({})]),
    formats: createIndex(),
    fills: createIndex(),
  }
}

function columnName(columnIndex) {
  let name = ''
  for (let rest = columnIndex + 1; rest > 0; rest = Math.floor((rest - 1) / LETTERS_IN_ALPHABET)) {
    name = String.fromCharCode(CODE_OF_LETTER_A + ((rest - 1) % LETTERS_IN_ALPHABET)) + name
  }
  return name
}

function storedValue(value, book) {
  if (typeof value === 'string') {
    book.stringCells += 1
    return { type: ` t="${STRING_CELL}"`, content: book.strings.of(value) }
  }
  if (typeof value === 'boolean') return { type: ` t="${BOOLEAN_CELL}"`, content: Number(value) }
  return { type: '', content: value }
}

function cellXml(cell, reference, book) {
  if (cell === null) return ''
  const { value, ...look } = cell
  const { type, content } = storedValue(value, book)
  return `<c r="${reference}" s="${book.looks.of(lookKey(look))}"${type}><v>${content}</v></c>`
}

function rowXml(cells, rowIndex, book) {
  const rowNumber = rowIndex + 1
  const cellsXml = cells.map((cell, columnIndex) => cellXml(cell, `${columnName(columnIndex)}${rowNumber}`, book))
  return `<row r="${rowNumber}">${cellsXml.join('')}</row>`
}

function columnsXml(widths) {
  if (widths.length === 0) return ''
  const columns = widths.map((width, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`)
  return `<cols>${columns.join('')}</cols>`
}

function sheetXml(sheet, isActive, book) {
  const selected = isActive ? ' tabSelected="1"' : ''
  const rows = sheet.rows.map((cells, rowIndex) => rowXml(cells, rowIndex, book))
  return (
    `${XML_DECLARATION}<worksheet xmlns="${SPREADSHEET_NAMESPACE}">` +
    `<sheetViews><sheetView${selected} workbookViewId="0"/></sheetViews>` +
    columnsXml(sheet.columnWidths) +
    `<sheetData>${rows.join('')}</sheetData></worksheet>`
  )
}

function cellFormatXml(key, book) {
  const { format, isBold, align, fill } = JSON.parse(key)
  const formatId = format === null ? GENERAL_FORMAT_ID : FIRST_CUSTOM_FORMAT_ID + book.formats.of(format)
  const fontId = isBold ? BOLD_FONT_ID : PLAIN_FONT_ID
  const fillId = fill === null ? NO_FILL_ID : FIRST_CUSTOM_FILL_ID + book.fills.of(fill)
  const alignment = align === null ? '' : `<alignment horizontal="${align}"/>`
  return (
    `<xf numFmtId="${formatId}" fontId="${fontId}" fillId="${fillId}" borderId="0" xfId="0"` +
    ` applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1">${alignment}</xf>`
  )
}

function numberFormatsXml(codes) {
  if (codes.length === 0) return ''
  const formats = codes.map((code, index) => `<numFmt numFmtId="${FIRST_CUSTOM_FORMAT_ID + index}" formatCode="${escapeXml(code)}"/>`)
  return `<numFmts count="${formats.length}">${formats.join('')}</numFmts>`
}

function fillsXml(colors) {
  const solid = colors.map((color) => `<fill><patternFill patternType="solid"><fgColor rgb="${color}"/><bgColor indexed="64"/></patternFill></fill>`)
  return (
    `<fills count="${FIRST_CUSTOM_FILL_ID + solid.length}">` +
    '<fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
    `${solid.join('')}</fills>`
  )
}

function stylesXml(book) {
  const cellFormats = book.looks.keys().map((key) => cellFormatXml(key, book))
  const font = `<sz val="${FONT_SIZE}"/><name val="${FONT_NAME}"/>`
  return (
    `${XML_DECLARATION}<styleSheet xmlns="${SPREADSHEET_NAMESPACE}">` +
    numberFormatsXml(book.formats.keys()) +
    `<fonts count="2"><font>${font}</font><font><b/>${font}</font></fonts>` +
    fillsXml(book.fills.keys()) +
    '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    `<cellXfs count="${cellFormats.length}">${cellFormats.join('')}</cellXfs>` +
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
    '</styleSheet>'
  )
}

function sharedStringsXml(book) {
  const items = book.strings.keys().map((text) => `<si><t xml:space="preserve">${escapeXml(text)}</t></si>`)
  return (
    `${XML_DECLARATION}<sst xmlns="${SPREADSHEET_NAMESPACE}" count="${book.stringCells}" uniqueCount="${items.length}">` +
    `${items.join('')}</sst>`
  )
}

function workbookXml(workbook) {
  const sheets = workbook.sheets.map(
    (sheet, index) => `<sheet name="${escapeXml(sheet.name)}" sheetId="${index + 1}" r:id="${relationId(index)}"/>`,
  )
  return (
    `${XML_DECLARATION}<workbook xmlns="${SPREADSHEET_NAMESPACE}" xmlns:r="${RELATIONSHIP_NAMESPACE}">` +
    `<bookViews><workbookView activeTab="${workbook.activeSheetIndex}"/></bookViews>` +
    `<sheets>${sheets.join('')}</sheets></workbook>`
  )
}

function relationsXml(relations) {
  const items = relations.map(
    ({ kind, target }, index) => `<Relationship Id="${relationId(index)}" Type="${RELATION_TYPE[kind]}" Target="${target}"/>`,
  )
  return `${XML_DECLARATION}<Relationships xmlns="${PACKAGE_RELATIONS_NAMESPACE}">${items.join('')}</Relationships>`
}

function contentTypesXml(workbookFiles) {
  const overrides = workbookFiles.map(
    ({ kind, target }) => `<Override PartName="/${WORKBOOK_FOLDER}${target}" ContentType="${CONTENT_TYPE[kind]}"/>`,
  )
  return (
    `${XML_DECLARATION}<Types xmlns="${CONTENT_TYPES_NAMESPACE}">` +
    `<Default Extension="rels" ContentType="${RELATIONS_CONTENT_TYPE}"/>` +
    `<Default Extension="xml" ContentType="${XML_CONTENT_TYPE}"/>` +
    `${overrides.join('')}</Types>`
  )
}

export function xlsxParts(workbook) {
  const book = createBook()
  const sheets = workbook.sheets.map((sheet, index) => ({
    kind: 'sheet',
    target: sheetFile(index),
    xml: sheetXml(sheet, index === workbook.activeSheetIndex, book),
  }))
  const shared = [
    { kind: 'styles', target: STYLES_FILE, xml: stylesXml(book) },
    { kind: 'sharedStrings', target: SHARED_STRINGS_FILE, xml: sharedStringsXml(book) },
  ]
  const workbookFile = { kind: 'workbook', target: WORKBOOK_FILE, xml: workbookXml(workbook) }
  const inWorkbookFolder = ({ target, xml }) => ({ path: `${WORKBOOK_FOLDER}${target}`, xml })

  return [
    { path: CONTENT_TYPES_PATH, xml: contentTypesXml([workbookFile, ...shared, ...sheets]) },
    { path: ROOT_RELATIONS_PATH, xml: relationsXml([{ kind: 'workbook', target: `${WORKBOOK_FOLDER}${WORKBOOK_FILE}` }]) },
    inWorkbookFolder(workbookFile),
    inWorkbookFolder({ target: WORKBOOK_RELATIONS_FILE, xml: relationsXml([...sheets, ...shared]) }),
    ...shared.map(inWorkbookFolder),
    ...sheets.map(inWorkbookFolder),
  ]
}

export function writeXlsx(workbook) {
  return zip(xlsxParts(workbook).map(({ path, xml }) => ({ path, bytes: encoder.encode(xml) })))
}
