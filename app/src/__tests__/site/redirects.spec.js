import { describe, expect, it } from 'vitest'
import { SITE_ORIGIN } from '../../constants/site.js'
import { readRedirectRules } from '../helpers/siteFiles.js'

describe('the redirects', () => {
  it('send every other host of the site to the one address', () => {
    const rules = readRedirectRules()

    for (const host of ['https://www.algiodev.gr', 'http://www.algiodev.gr', 'https://algiodev-gr.netlify.app']) {
      expect(rules, host).toContainEqual({ from: `${host}/*`, to: `${SITE_ORIGIN}/:splat`, status: '301!' })
    }
  })

  it('answer the standard address of security.txt with the file at the root', () => {
    expect(readRedirectRules()).toContainEqual({ from: '/.well-known/security.txt', to: '/security.txt', status: '200' })
  })

  it('answer every other address with the app: last, and never in place of a real file', () => {
    expect(readRedirectRules().at(-1)).toEqual({ from: '/*', to: '/index.html', status: '200' })
  })
})
