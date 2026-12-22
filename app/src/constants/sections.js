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
  { key: SECTION.OVERVIEW, icon: 'home', group: NAV_GROUP.WORK },
  { key: SECTION.TABLES, icon: 'table', group: NAV_GROUP.WORK },
  { key: SECTION.TRIAL, icon: 'bars', group: NAV_GROUP.WORK },
  { key: SECTION.IMPORT, icon: 'upload', group: NAV_GROUP.WORK },
  { key: SECTION.SETTINGS, icon: 'settings', group: NAV_GROUP.UTILITY },
  { key: SECTION.HELP, icon: 'help', group: NAV_GROUP.UTILITY },
]

export const NAV_GROUPS = Object.values(NAV_GROUP).map((group) => NAV_ITEMS.filter((item) => item.group === group))

export const SHEET_SECTIONS = [SECTION.TABLES, SECTION.TRIAL]


export const SECTION_NAMES = Object.values(SECTION)

export const HASH_MARK = '#'
