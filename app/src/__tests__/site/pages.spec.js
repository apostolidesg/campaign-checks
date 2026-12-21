import { readdirSync, readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PAGE } from '../../constants/routes.js'
import { SECTION } from '../../constants/sections.js'
import { MAIL_LINK, MAIN_ID } from '../../constants/site.js'
import { searchableAddresses, siteAddresses } from '../../util/addresses.js'
import { readRepoFile } from '../helpers/siteFiles.js'
import { pageOf, siteAt } from '../helpers/siteAt.js'

const SOURCE = new URL('../../', import.meta.url)
const LEADS_NOWHERE = ['/kati/', '/en/kati/']
const ADDRESSES = [...siteAddresses().map(({ path }) => path), ...LEADS_NOWHERE]
const SEARCHABLE = searchableAddresses().map(({ path }) => path)
const FROM_ANOTHER_SITE = /(?:url\(\s*['"]?|@import\s+['"]|\s(?:src|href|srcset|action|poster)=["'])(?:https?:)?\/\//i

function headingLevels(html) {
  return [...html.matchAll(/<h([1-6])[\s>]/g)].map(([, level]) => Number(level))
}

function linksOf(html) {
  return [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map(([, href]) => href)
}

function idsOf(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
}

function tagsOf(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(([tag]) => tag)
}

function sourceFiles(folder) {
  return readdirSync(new URL(folder, SOURCE), { recursive: true })
    .filter((name) => /\.(vue|css)$/.test(name))
    .map((name) => `${folder}/${name}`)
}

afterEach(() => vi.unstubAllGlobals())

describe('every page of the site', () => {
  it('starts its headings with the main one and skips no level on the way down', async () => {
    for (const address of ADDRESSES) {
      const levels = headingLevels(await siteAt(address))

      expect(levels[0], address).toBe(1)
      levels.slice(1).forEach((level, index) => expect(level - levels[index], address).toBeLessThanOrEqual(1))
    }
  })

  it('opens with a link that skips to its content', async () => {
    for (const address of ADDRESSES) {
      const html = await siteAt(address)

      expect(linksOf(html)[0], address).toBe(`#${MAIN_ID}`)
      expect(tagsOf(html, 'main')[0], address).toContain(`id="${MAIN_ID}"`)
    }
  })

  it('links only to pages that exist, to places on the same page, and to the email of the company', async () => {
    for (const address of ADDRESSES) {
      const html = await siteAt(address)
      const places = [...idsOf(html), ...Object.values(SECTION)]

      for (const href of linksOf(html)) {
        if (href.startsWith('#')) expect(places, `${address} ${href}`).toContain(href.slice(1))
        else if (href.startsWith('/')) expect(pageOf(href), `${address} ${href}`).not.toBe(PAGE.NOT_FOUND)
        else expect(href, address).toBe(MAIL_LINK)
      }
    }
  })

  it('writes its own links with the slash at the end', async () => {
    for (const address of ADDRESSES) {
      const own = linksOf(await siteAt(address)).filter((href) => href.startsWith('/'))

      for (const href of own) expect(href.endsWith('/'), `${address} ${href}`).toBe(true)
    }
  })

  it('describes every picture, or hides it from a screen reader when it only decorates', async () => {
    for (const address of ADDRESSES) {
      const html = await siteAt(address)

      for (const picture of tagsOf(html, 'img')) expect(picture, address).toMatch(/\salt="/)
      for (const drawing of tagsOf(html, 'svg')) {
        expect(drawing, address).toMatch(/aria-hidden="true"|role="img"[^>]*aria-label="[^"]+"|aria-label="[^"]+"[^>]*role="img"/)
      }
    }
  })
})

describe('the pages that are meant to be found', () => {
  it('ask the visitor for nothing: no form and no field', async () => {
    for (const address of SEARCHABLE) {
      const html = await siteAt(address)

      for (const name of ['form', 'input', 'select', 'textarea']) expect(tagsOf(html, name), `${address} ${name}`).toEqual([])
    }
  })
})

describe('what the pages load', () => {
  it('comes from the site itself: no style, font, picture or script from another site', () => {
    const files = ['assets/css', 'components', 'pages'].flatMap(sourceFiles)

    expect(files.length).toBeGreaterThan(10)
    for (const file of files) expect(readFileSync(new URL(file, SOURCE), 'utf8'), file).not.toMatch(FROM_ANOTHER_SITE)
    expect(readRepoFile('app/index.html')).not.toMatch(FROM_ANOTHER_SITE)
    expect(readRepoFile('app/src/App.vue')).not.toMatch(FROM_ANOTHER_SITE)
  })
})
