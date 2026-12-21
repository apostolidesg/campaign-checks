import { ANY_LANGUAGE, NOINDEX } from '../constants/head.js'
import { DEFAULT_LANGUAGE } from '../constants/languages.js'
import { PATHS, SEARCHABLE_PAGES } from '../constants/routes.js'
import { TEXTS } from '../constants/texts.js'
import { absoluteAddress } from './addresses.js'

function languagePair(page) {
  const paths = PATHS[page]
  const pair = Object.entries(paths).map(([hreflang, path]) => ({ hreflang, href: absoluteAddress(path) }))
  return [...pair, { hreflang: ANY_LANGUAGE, href: absoluteAddress(paths[DEFAULT_LANGUAGE]) }]
}

export function pageHead(page, language) {
  const { title, description } = TEXTS[language].head[page]
  const isSearchable = SEARCHABLE_PAGES.includes(page)
  return {
    language,
    title,
    description,
    robots: isSearchable ? undefined : NOINDEX,
    canonical: isSearchable ? absoluteAddress(PATHS[page][language]) : undefined,
    alternates: isSearchable ? languagePair(page) : [],
  }
}

export function headTags({ description, robots, canonical, alternates }) {
  return [
    description && { tag: 'meta', attributes: { name: 'description', content: description } },
    robots && { tag: 'meta', attributes: { name: 'robots', content: robots } },
    canonical && { tag: 'link', attributes: { rel: 'canonical', href: canonical } },
    ...alternates.map(({ hreflang, href }) => ({ tag: 'link', attributes: { rel: 'alternate', hreflang, href } })),
  ].filter(Boolean)
}
