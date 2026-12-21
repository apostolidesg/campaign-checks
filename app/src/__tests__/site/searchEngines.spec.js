import { describe, expect, it } from 'vitest'
import { SITE_ORIGIN } from '../../constants/site.js'
import { absoluteAddress, searchableAddresses, siteAddresses } from '../../util/addresses.js'
import { pageHead } from '../../util/pageHead.js'
import { headersFor, readPublicFile } from '../helpers/siteFiles.js'

function sitemapEntries() {
  return [...readPublicFile('sitemap.xml').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
    address: entry.match(/<loc>([^<]+)<\/loc>/)[1],
    alternates: [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map(
      ([, hreflang, href]) => ({ hreflang, href }),
    ),
  }))
}

describe('what search engines are told', () => {
  it('lets them read the site and points them to the sitemap', () => {
    expect(readPublicFile('robots.txt').trim().split('\n')).toEqual([
      'User-agent: *',
      'Allow: /',
      `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ])
  })

  it('lists in the sitemap the pages that are meant to be found, and only those', () => {
    const listed = sitemapEntries().map(({ address }) => address)

    expect(listed).toEqual(searchableAddresses().map(({ path }) => absoluteAddress(path)))
  })

  it('pairs each listed page with its other language, the same way the page itself does', () => {
    const listed = sitemapEntries()

    searchableAddresses().forEach(({ page, language }, index) => {
      expect(listed[index].alternates, `${page} ${language}`).toEqual(pageHead(page, language).alternates)
    })
  })

  it('keeps every other page out of search results with a header', () => {
    const searchable = searchableAddresses().map(({ path }) => path)

    for (const { path } of siteAddresses()) {
      const expected = searchable.includes(path) ? undefined : 'noindex'
      expect(headersFor(path)['X-Robots-Tag'], path).toBe(expected)
    }
  })
})
