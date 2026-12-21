import { describe, expect, it } from 'vitest'
import { toNumber } from '../../util/numbers.js'

describe('reading the export', () => {
  it('reads the numbers the way Google Ads writes them', () => {
    expect(toNumber('1,234.56')).toBe(1234.56)
    expect(toNumber('2,050')).toBe(2050)
    expect(toNumber(' --')).toBeNull()
    expect(toNumber('10.00%')).toBeNull()
    expect(toNumber('')).toBeNull()
    expect(toNumber(undefined)).toBeNull()
  })
})
