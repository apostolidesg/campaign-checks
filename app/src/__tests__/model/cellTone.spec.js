import { describe, expect, it } from 'vitest'
import { TONE } from '../../constants/tones.js'
import { cellTone } from '../../model/cellTone.js'

describe('cellTone', () => {
  it('marks a check as passed or failed', () => {
    expect(cellTone(true, 'check')).toBe(TONE.PASSED)
    expect(cellTone(false, 'check')).toBe(TONE.FAILED)
  })

  it('leaves an empty check alone', () => {
    expect(cellTone(null, 'check')).toBeNull()
  })

  it('marks a number below zero', () => {
    expect(cellTone(-4380, 'money')).toBe(TONE.NEGATIVE)
    expect(cellTone(-3, 'whole')).toBe(TONE.NEGATIVE)
  })

  it('leaves zero, positive numbers, text and dates alone', () => {
    expect(cellTone(0, 'money')).toBeNull()
    expect(cellTone(84.25, 'money')).toBeNull()
    expect(cellTone('-', 'whole')).toBeNull()
    expect(cellTone(-1, 'date')).toBeNull()
  })
})
