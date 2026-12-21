export const SECTION = {
  CAMPAIGNS: 'campaigns',
  IMPORT: 'import',
  HELP: 'help',
}

export const NAV_ITEMS = [
  { key: SECTION.CAMPAIGNS, label: 'Καμπάνιες', icon: 'table' },
  { key: SECTION.IMPORT, label: 'Φόρτωση report', icon: 'upload' },
  { key: SECTION.HELP, label: 'Πώς δουλεύει', icon: 'help' },
]

export const SECTION_NAMES = Object.values(SECTION)

export const HASH_MARK = '#'
