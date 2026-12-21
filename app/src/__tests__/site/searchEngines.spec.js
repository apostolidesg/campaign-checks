import { describe, expect, it } from 'vitest'
import { PATH, SEARCHABLE_PATHS } from '../../constants/routes.js'
import { SITE_ORIGIN } from '../../constants/site.js'
import { headersFor, readPublicFile } from '../helpers/siteFiles.js'

describe('what search engines are told', () => {
  it('lets them read the site and points them to the sitemap', () => {
    expect(readPublicFile('robots.txt').trim().split('\n')).toEqual([
      'User-agent: *',
      'Allow: /',
      `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ])
  })

  it('lists in the sitemap the pages that are meant to be found, and only those', () => {
    const listed = [...readPublicFile('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, address]) => address)

    expect(listed).toEqual(SEARCHABLE_PATHS.map((path) => `${SITE_ORIGIN}${path}`))
  })

  it('keeps every other page out of search results with a header', () => {
    for (const path of Object.values(PATH)) {
      const expected = SEARCHABLE_PATHS.includes(path) ? undefined : 'noindex'
      expect(headersFor(path)['X-Robots-Tag'], path).toBe(expected)
    }
  })
})
