export const XLSX_MIME_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

export const CONTENT_TYPES_PATH = '[Content_Types].xml'
export const ROOT_RELATIONS_PATH = '_rels/.rels'
export const WORKBOOK_FOLDER = 'xl/'
export const WORKBOOK_FILE = 'workbook.xml'
export const WORKBOOK_RELATIONS_FILE = '_rels/workbook.xml.rels'
export const STYLES_FILE = 'styles.xml'
export const SHARED_STRINGS_FILE = 'sharedStrings.xml'
export const SHEET_FILE_START = 'worksheets/sheet'
export const XML_EXTENSION = '.xml'

export const SPREADSHEET_NAMESPACE = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
export const RELATIONSHIP_NAMESPACE = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
export const PACKAGE_RELATIONS_NAMESPACE = 'http://schemas.openxmlformats.org/package/2006/relationships'
export const CONTENT_TYPES_NAMESPACE = 'http://schemas.openxmlformats.org/package/2006/content-types'

const SPREADSHEET_CONTENT = 'application/vnd.openxmlformats-officedocument.spreadsheetml'

export const RELATIONS_CONTENT_TYPE = 'application/vnd.openxmlformats-package.relationships+xml'
export const XML_CONTENT_TYPE = 'application/xml'
export const CONTENT_TYPE = {
  workbook: `${SPREADSHEET_CONTENT}.sheet.main+xml`,
  sheet: `${SPREADSHEET_CONTENT}.worksheet+xml`,
  styles: `${SPREADSHEET_CONTENT}.styles+xml`,
  sharedStrings: `${SPREADSHEET_CONTENT}.sharedStrings+xml`,
}
export const RELATION_TYPE = {
  workbook: `${RELATIONSHIP_NAMESPACE}/officeDocument`,
  sheet: `${RELATIONSHIP_NAMESPACE}/worksheet`,
  styles: `${RELATIONSHIP_NAMESPACE}/styles`,
  sharedStrings: `${RELATIONSHIP_NAMESPACE}/sharedStrings`,
}

export const STRING_CELL = 's'
export const BOOLEAN_CELL = 'b'

export const FONT_NAME = 'Calibri'
export const FONT_SIZE = 11
export const PLAIN_FONT_ID = 0
export const BOLD_FONT_ID = 1
export const GENERAL_FORMAT_ID = 0
export const FIRST_CUSTOM_FORMAT_ID = 164
export const NO_FILL_ID = 0
export const FIRST_CUSTOM_FILL_ID = 2

export const LETTERS_IN_ALPHABET = 26
export const CODE_OF_LETTER_A = 65
