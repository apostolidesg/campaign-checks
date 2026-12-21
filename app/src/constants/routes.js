import { LANGUAGE } from './languages.js'

export const PAGE = {
  LANDING: 'landing',
  TOOL: 'tool',
  PRIVACY: 'privacy',
  NOT_FOUND: 'not-found',
}

export const PATHS = {
  [PAGE.LANDING]: { [LANGUAGE.EL]: '/', [LANGUAGE.EN]: '/en/' },
  [PAGE.TOOL]: { [LANGUAGE.EL]: '/campaign-checks/' },
  [PAGE.PRIVACY]: { [LANGUAGE.EL]: '/aporrito/', [LANGUAGE.EN]: '/en/privacy/' },
}

export const ANY_OTHER_PATH = {
  [LANGUAGE.EL]: '/:pathMatch(.*)*',
  [LANGUAGE.EN]: '/en/:pathMatch(.*)*',
}

export const SEARCHABLE_PAGES = [PAGE.LANDING, PAGE.PRIVACY]

export const PATH = {
  LANDING: PATHS[PAGE.LANDING][LANGUAGE.EL],
  TOOL: PATHS[PAGE.TOOL][LANGUAGE.EL],
  PRIVACY: PATHS[PAGE.PRIVACY][LANGUAGE.EL],
}
