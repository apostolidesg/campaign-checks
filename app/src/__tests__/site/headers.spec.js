import { describe, expect, it } from 'vitest'
import buildSettings from '../../../vite.config.js'
import { DEFAULT_LANGUAGE } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { pathOf, siteAddresses } from '../../util/addresses.js'
import { headersFor, readHeaderRules, readRepoFile } from '../helpers/siteFiles.js'

const ANY_ENDING = '*'

function policyOf(path) {
  const policy = {}
  for (const directive of headersFor(path)['Content-Security-Policy'].split(';')) {
    const [name, ...sources] = directive.trim().split(/\s+/)
    policy[name] = sources
  }
  return policy
}

function startOf(rulePath) {
  return rulePath.endsWith(ANY_ENDING) ? rulePath.slice(0, -1) : rulePath
}

function canMatchTheSameAddress(one, other) {
  if (!one.endsWith(ANY_ENDING) && !other.endsWith(ANY_ENDING)) return one === other
  if (!one.endsWith(ANY_ENDING)) return one.startsWith(startOf(other))
  if (!other.endsWith(ANY_ENDING)) return other.startsWith(startOf(one))
  return startOf(one).startsWith(startOf(other)) || startOf(other).startsWith(startOf(one))
}

const LANDING = pathOf(PAGE.LANDING, DEFAULT_LANGUAGE)
const TOOL = pathOf(PAGE.TOOL, DEFAULT_LANGUAGE)

describe('the security headers', () => {
  it('let every page load only what the site itself serves', () => {
    for (const { path } of siteAddresses()) {
      expect(policyOf(path), path).toEqual({
        'default-src': ["'none'"],
        'script-src': ["'self'"],
        'style-src': ["'self'"],
        'font-src': ["'self'"],
        'img-src': ["'self'"],
        'connect-src': ["'none'"],
        'form-action': ["'none'"],
        'base-uri': ["'none'"],
        'frame-ancestors': ["'none'"],
      })
    }
  })

  it('forbid the browser to send anything anywhere, so the report stays in the browser', () => {
    const policy = headersFor(TOOL)['Content-Security-Policy']

    expect(policy).toContain("connect-src 'none'")
    expect(policy).toContain("form-action 'none'")
    expect(policy).not.toMatch(/https?:|wss?:|data:|blob:|\*|unsafe/)
  })

  it('have nothing to block in the page shell', () => {
    const shell = readRepoFile('app/index.html')

    expect(shell.match(/<script(?![^>]*\ssrc=)[^>]*>/g)).toBeNull()
    expect(shell).not.toMatch(/<style[\s>]/)
    expect(shell).not.toMatch(/\sstyle=/)
    expect(shell).not.toMatch(/\son[a-z]+=/)
    expect(shell).not.toMatch(/https?:\/\//)
  })

  it('have no inlined font or image to refuse: the build writes each one as a file', () => {
    expect(buildSettings.build.assetsInlineLimit).toBe(0)
  })

  it('keep the site out of frames and the connection on https', () => {
    const headers = headersFor(LANDING)

    expect(headers['Strict-Transport-Security']).toBe('max-age=31536000')
    expect(headers['X-Frame-Options']).toBe('DENY')
    expect(headers['X-Content-Type-Options']).toBe('nosniff')
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['Cross-Origin-Opener-Policy']).toBe('same-origin')
    expect(headers['Cross-Origin-Resource-Policy']).toBe('same-site')
  })

  it('ask for no feature of the device', () => {
    expect(headersFor(LANDING)['Permissions-Policy']).toBe(
      'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), browsing-topics=()',
    )
  })

  it('let the browser keep the built files, whose names change when their content does', () => {
    expect(headersFor('/assets/index-abc123.js')['Cache-Control']).toBe('public, max-age=31536000, immutable')
    expect(headersFor(LANDING)['Cache-Control']).toBeUndefined()
  })

  it('name each header in one rule only, among rules that can match the same address', () => {
    const rules = readHeaderRules()

    for (const [index, rule] of rules.entries()) {
      for (const other of rules.slice(index + 1)) {
        if (!canMatchTheSameAddress(rule.path, other.path)) continue
        const shared = Object.keys(rule.headers).filter((name) => name in other.headers)
        expect(shared, `${rule.path} and ${other.path}`).toEqual([])
      }
    }
  })
})
