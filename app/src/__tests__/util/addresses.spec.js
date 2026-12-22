import { describe, expect, it } from 'vitest'
import { LANGUAGE } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { absoluteAddress, notFoundPatterns, pathOf, searchableAddresses, siteAddresses } from '../../util/addresses.js'

describe('the addresses of the pages', () => {
  it('gives each page one address per language it exists in', () => {
    expect(siteAddresses()).toEqual([
      { page: PAGE.LANDING, language: LANGUAGE.EL, path: '/' },
      { page: PAGE.LANDING, language: LANGUAGE.EN, path: '/en/' },
      { page: PAGE.TOOL, language: LANGUAGE.EL, path: '/campaign-checks/' },
      { page: PAGE.TOOL, language: LANGUAGE.EN, path: '/en/campaign-checks/' },
      { page: PAGE.PRIVACY, language: LANGUAGE.EL, path: '/aporrito/' },
      { page: PAGE.PRIVACY, language: LANGUAGE.EN, path: '/en/privacy/' },
    ])
  })

  it('ends every address with a slash', () => {
    for (const { path } of siteAddresses()) expect(path.endsWith('/'), path).toBe(true)
  })

  it('finds the address of a page in a language', () => {
    expect(pathOf(PAGE.LANDING, LANGUAGE.EN)).toBe('/en/')
    expect(pathOf(PAGE.PRIVACY, LANGUAGE.EL)).toBe('/aporrito/')
    expect(pathOf(PAGE.PRIVACY, LANGUAGE.EN)).toBe('/en/privacy/')
  })

  it('finds the tool in both languages', () => {
    expect(pathOf(PAGE.TOOL, LANGUAGE.EL)).toBe('/campaign-checks/')
    expect(pathOf(PAGE.TOOL, LANGUAGE.EN)).toBe('/en/campaign-checks/')
  })

  it('leads to the landing of the language from a page that has no address of its own', () => {
    expect(pathOf(PAGE.NOT_FOUND, LANGUAGE.EL)).toBe('/')
    expect(pathOf(PAGE.NOT_FOUND, LANGUAGE.EN)).toBe('/en/')
    expect(pathOf(undefined, LANGUAGE.EN)).toBe('/en/')
  })

  it('catches every other address, per language', () => {
    expect(notFoundPatterns()).toEqual([
      { page: PAGE.NOT_FOUND, language: LANGUAGE.EL, path: '/:pathMatch(.*)*' },
      { page: PAGE.NOT_FOUND, language: LANGUAGE.EN, path: '/en/:pathMatch(.*)*' },
    ])
  })

  it('lists the pages that are meant to be found: the landing and the privacy page, in both languages', () => {
    expect(searchableAddresses().map(({ path }) => path)).toEqual(['/', '/en/', '/aporrito/', '/en/privacy/'])
  })

  it('writes an address in full with the name of the site', () => {
    expect(absoluteAddress('/en/privacy/')).toBe('https://algiodev.gr/en/privacy/')
  })
})
