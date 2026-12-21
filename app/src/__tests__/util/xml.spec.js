import { describe, expect, it } from 'vitest'
import { escapeXml } from '../../util/xml.js'

describe('text that goes into XML', () => {
  it('escapes the characters XML keeps for itself', () => {
    expect(escapeXml('R&D <new> "plan"')).toBe('R&amp;D &lt;new&gt; &quot;plan&quot;')
  })

  it('drops the control characters XML does not allow', () => {
    expect(escapeXml('Brand\u0000 \u000bSearch\tok')).toBe('Brand Search\tok')
  })
})
