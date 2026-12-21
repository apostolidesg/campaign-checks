import { DEFAULT_LANGUAGE } from '../constants/languages.js'
import { ANY_OTHER_PATH, PAGE, PATHS, SEARCHABLE_PAGES } from '../constants/routes.js'
import { SITE_ORIGIN } from '../constants/site.js'

export function siteAddresses() {
  return Object.entries(PATHS).flatMap(([page, paths]) =>
    Object.entries(paths).map(([language, path]) => ({ page, language, path })),
  )
}

export function notFoundPatterns() {
  return Object.entries(ANY_OTHER_PATH).map(([language, path]) => ({ page: PAGE.NOT_FOUND, language, path }))
}

export function searchableAddresses() {
  return siteAddresses().filter(({ page }) => SEARCHABLE_PAGES.includes(page))
}

export function pathOf(page, language) {
  const paths = PATHS[page] ?? PATHS[PAGE.LANDING]
  return paths[language] ?? paths[DEFAULT_LANGUAGE]
}

export function absoluteAddress(path) {
  return `${SITE_ORIGIN}${path}`
}
