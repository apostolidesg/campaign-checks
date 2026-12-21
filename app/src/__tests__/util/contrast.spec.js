import { describe, expect, it } from 'vitest'
import { LARGE_TEXT_CONTRAST, MARK_CONTRAST, TEXT_CONTRAST } from '../../constants/contrast.js'
import { contrastRatio } from '../../util/contrast.js'

function rounded(ratio) {
  return Math.round(ratio * 100) / 100
}

describe('the contrast of two colours', () => {
  it('runs from 1, the same colour, to 21, black on white', () => {
    expect(contrastRatio('#ffffff', '#ffffff')).toBe(1)
    expect(rounded(contrastRatio('#000000', '#ffffff'))).toBe(21)
  })

  it('does not depend on which colour is the text and which the ground', () => {
    expect(contrastRatio('#075e54', '#ffffff')).toBe(contrastRatio('#ffffff', '#075e54'))
  })

  it('reads capital letters and the short form of a colour', () => {
    expect(contrastRatio('#FFF', '#000')).toBe(contrastRatio('#ffffff', '#000000'))
  })

  it('agrees with the grey that sits just above the limit for text', () => {
    expect(rounded(contrastRatio('#767676', '#ffffff'))).toBe(4.54)
    expect(contrastRatio('#767676', '#ffffff')).toBeGreaterThan(TEXT_CONTRAST)
    expect(contrastRatio('#777777', '#ffffff')).toBeLessThan(TEXT_CONTRAST)
  })

  it('gives the numbers Chrome measured on the agreed look of the landing', () => {
    expect(rounded(contrastRatio('#14231f', '#f1f4f3'))).toBe(14.71)
    expect(rounded(contrastRatio('#3d4f4a', '#f1f4f3'))).toBe(7.85)
    expect(rounded(contrastRatio('#ffffff', '#075e54'))).toBe(7.67)
    expect(rounded(contrastRatio('#095c3b', '#ffffff'))).toBe(8.06)
    expect(rounded(contrastRatio('#a3262d', '#ffffff'))).toBe(7.31)
  })

  it('names the limits of WCAG 2.2 level AA', () => {
    expect([TEXT_CONTRAST, LARGE_TEXT_CONTRAST, MARK_CONTRAST]).toEqual([4.5, 3, 3])
  })
})
