import { describe, expect, it } from 'vitest'
import { LANGUAGE } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { TEXTS } from '../../constants/texts.js'
import { searchableAddresses } from '../../util/addresses.js'
import { headTags, pageHead } from '../../util/pageHead.js'

const LANDING_PAIR = [
  { hreflang: 'el', href: 'https://algiodev.gr/' },
  { hreflang: 'en', href: 'https://algiodev.gr/en/' },
  { hreflang: 'x-default', href: 'https://algiodev.gr/' },
]

describe('the head of a page', () => {
  it('names the landing in Greek, with its own address and its pair in the other language', () => {
    expect(pageHead(PAGE.LANDING, LANGUAGE.EL)).toEqual({
      language: 'el',
      title: TEXTS.el.head.landing.title,
      description: TEXTS.el.head.landing.description,
      robots: undefined,
      canonical: 'https://algiodev.gr/',
      alternates: LANDING_PAIR,
    })
  })

  it('gives the English landing the same pair and its own address', () => {
    const head = pageHead(PAGE.LANDING, LANGUAGE.EN)

    expect(head.language).toBe('en')
    expect(head.title).toBe(TEXTS.en.head.landing.title)
    expect(head.canonical).toBe('https://algiodev.gr/en/')
    expect(head.alternates).toEqual(LANDING_PAIR)
  })

  it('names the landing after the tool, in both languages', () => {
    expect(pageHead(PAGE.LANDING, LANGUAGE.EL).title).toBe('Campaign Checks – Δες πώς πάνε οι καμπάνιες σου')
    expect(pageHead(PAGE.LANDING, LANGUAGE.EN).title).toBe('Campaign Checks – See how your campaigns are doing')
  })

  it('pairs the privacy page with its English address', () => {
    expect(pageHead(PAGE.PRIVACY, LANGUAGE.EN).canonical).toBe('https://algiodev.gr/en/privacy/')
    expect(pageHead(PAGE.PRIVACY, LANGUAGE.EL).alternates).toEqual([
      { hreflang: 'el', href: 'https://algiodev.gr/aporrito/' },
      { hreflang: 'en', href: 'https://algiodev.gr/en/privacy/' },
      { hreflang: 'x-default', href: 'https://algiodev.gr/aporrito/' },
    ])
  })

  it('keeps the tool and the not found page out of search results, with no address to prefer', () => {
    for (const page of [PAGE.TOOL, PAGE.NOT_FOUND]) {
      const head = pageHead(page, LANGUAGE.EL)

      expect(head.robots, page).toBe('noindex')
      expect(head.canonical, page).toBeUndefined()
      expect(head.alternates, page).toEqual([])
    }
  })

  it('names the not found page in the language of the address', () => {
    expect(pageHead(PAGE.NOT_FOUND, LANGUAGE.EL).title).toBe('Η σελίδα δεν βρέθηκε – Algiodev')
    expect(pageHead(PAGE.NOT_FOUND, LANGUAGE.EN).title).toBe('Page not found – Algiodev')
  })

  it('describes every page that is meant to be found, in a length search results show whole', () => {
    for (const { page, language } of searchableAddresses()) {
      const { description } = pageHead(page, language)

      expect(description.length, `${page} ${language}`).toBeGreaterThanOrEqual(70)
      expect(description.length, `${page} ${language}`).toBeLessThanOrEqual(160)
    }
  })

  it('gives every page that is meant to be found a title of its own', () => {
    const titles = searchableAddresses().map(({ page, language }) => pageHead(page, language).title)

    expect(new Set(titles).size).toBe(titles.length)
    for (const title of titles) expect(title.length, title).toBeLessThanOrEqual(60)
  })
})

describe('the tags of the head', () => {
  it('writes the description, the address to prefer and the pair of languages', () => {
    expect(headTags(pageHead(PAGE.LANDING, LANGUAGE.EN))).toEqual([
      { tag: 'meta', attributes: { name: 'description', content: TEXTS.en.head.landing.description } },
      { tag: 'link', attributes: { rel: 'canonical', href: 'https://algiodev.gr/en/' } },
      { tag: 'link', attributes: { rel: 'alternate', hreflang: 'el', href: 'https://algiodev.gr/' } },
      { tag: 'link', attributes: { rel: 'alternate', hreflang: 'en', href: 'https://algiodev.gr/en/' } },
      { tag: 'link', attributes: { rel: 'alternate', hreflang: 'x-default', href: 'https://algiodev.gr/' } },
    ])
  })

  it('writes only the word to search engines for a page that stays out of results', () => {
    expect(headTags(pageHead(PAGE.NOT_FOUND, LANGUAGE.EN))).toEqual([
      { tag: 'meta', attributes: { name: 'robots', content: 'noindex' } },
    ])
  })
})
