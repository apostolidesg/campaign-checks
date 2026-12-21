export const SECTION = {
  OVERVIEW: 'overview',
  TABLES: 'tables',
  TRIAL: 'trial',
  IMPORT: 'import',
  HELP: 'help',
}

export const NAV_ITEMS = [
  { key: SECTION.OVERVIEW, label: 'Επισκόπηση', icon: 'home' },
  { key: SECTION.TABLES, label: 'Πίνακες', icon: 'table' },
  { key: SECTION.TRIAL, label: 'Νέα όψη (δοκιμή)', icon: 'bars' },
  { key: SECTION.IMPORT, label: 'Φόρτωση report', icon: 'upload' },
  { key: SECTION.HELP, label: 'Πώς δουλεύει', icon: 'help' },
]

export const SHEET_SECTIONS = [SECTION.TABLES, SECTION.TRIAL]

export const SECTION_NAMES = Object.values(SECTION)

export const HASH_MARK = '#'
