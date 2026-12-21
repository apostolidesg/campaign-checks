import { TITLE_SEPARATOR, TOOL_NAME } from './sheet.js'
import { SITE_NAME } from './site.js'

export const ROUTE = {
  LANDING: 'landing',
  TOOL: 'tool',
  PRIVACY: 'privacy',
  NOT_FOUND: 'not-found',
}

export const PATH = {
  LANDING: '/',
  TOOL: '/campaign-checks/',
  PRIVACY: '/aporrito/',
}

export const ANY_OTHER_PATH = '/:pathMatch(.*)*'

export const PAGE_TITLE = {
  [ROUTE.LANDING]: SITE_NAME,
  [ROUTE.TOOL]: TOOL_NAME,
  [ROUTE.PRIVACY]: `Στοιχεία και απόρρητο${TITLE_SEPARATOR}${SITE_NAME}`,
  [ROUTE.NOT_FOUND]: `Η σελίδα δεν βρέθηκε${TITLE_SEPARATOR}${SITE_NAME}`,
}

export const SEARCHABLE_PATHS = [PATH.LANDING, PATH.PRIVACY]
