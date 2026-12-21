export const SECTION = {
  OVERVIEW: 'overview',
  TABLES: 'tables',
  TRIAL: 'trial',
  IMPORT: 'import',
  SETTINGS: 'settings',
  HELP: 'help',
}

export const NAV_GROUP = {
  WORK: 'work',
  UTILITY: 'utility',
}

export const NAV_ITEMS = [
  { key: SECTION.OVERVIEW, label: 'Επισκόπηση', icon: 'home', group: NAV_GROUP.WORK },
  { key: SECTION.TABLES, label: 'Πίνακες', icon: 'table', group: NAV_GROUP.WORK },
  { key: SECTION.TRIAL, label: 'Νέα όψη (δοκιμή)', icon: 'bars', group: NAV_GROUP.WORK },
  { key: SECTION.IMPORT, label: 'Φόρτωση report', icon: 'upload', group: NAV_GROUP.WORK },
  { key: SECTION.SETTINGS, label: 'Ρυθμίσεις', icon: 'settings', group: NAV_GROUP.UTILITY },
  { key: SECTION.HELP, label: 'Πώς δουλεύει', icon: 'help', group: NAV_GROUP.UTILITY },
]

export const NAV_GROUPS = Object.values(NAV_GROUP).map((group) => NAV_ITEMS.filter((item) => item.group === group))

export const SHEET_SECTIONS = [SECTION.TABLES, SECTION.TRIAL]

export const SHEET_DESCRIPTIONS = {
  [SECTION.TABLES]: 'Οι πίνακες του ελέγχου, με τις στήλες του Excel. Το budget και τον στόχο τα γράφεις στα λευκά κουτιά.',
  [SECTION.TRIAL]: 'Οι ίδιοι αριθμοί με μπάρες και λέξεις αντί για TRUE / FALSE. Οι Πίνακες και το Excel δεν αλλάζουν.',
}

export const SECTION_NAMES = Object.values(SECTION)

export const HASH_MARK = '#'
