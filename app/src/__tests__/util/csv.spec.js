import { describe, expect, it } from 'vitest'
import { parseCsv } from '../../util/csv.js'

describe('reading the export', () => {
  it('keeps commas, quotes and line breaks that sit inside quotes', () => {
    expect(parseCsv('a,"b,1","say ""hi"""\r\n"two\nlines",,\n')).toEqual([
      ['a', 'b,1', 'say "hi"'],
      ['two\nlines', '', ''],
    ])
  })
})
