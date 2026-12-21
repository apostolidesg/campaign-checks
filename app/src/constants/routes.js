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

export const SEARCHABLE_PATHS = [PATH.LANDING, PATH.PRIVACY]
