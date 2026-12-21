import { describe, expect, it } from 'vitest'
import { CONTACT_EMAIL, SITE_ORIGIN } from '../../constants/site.js'
import { readPublicFile } from '../helpers/siteFiles.js'

function fields() {
  const lines = readPublicFile('security.txt').trim().split('\n')
  return Object.fromEntries(lines.map((line) => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]))
}

describe('security.txt', () => {
  it('says where to write and where the file lives', () => {
    expect(fields()).toMatchObject({
      Contact: `mailto:${CONTACT_EMAIL}`,
      'Preferred-Languages': 'el, en',
      Canonical: `${SITE_ORIGIN}/.well-known/security.txt`,
    })
  })

  it('has not expired (when this fails, move Expires up to a year ahead)', () => {
    expect(new Date(fields().Expires).getTime()).toBeGreaterThan(Date.now())
  })
})
