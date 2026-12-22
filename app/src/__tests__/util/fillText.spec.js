import { describe, expect, it } from 'vitest'
import { fillText } from '../../util/fillText.js'

describe('filling a text', () => {
  it('puts each value in its place by name', () => {
    expect(fillText('Το «{fileName}», περίοδος {period}.', { fileName: 'a.csv', period: 2026 })).toBe('Το «a.csv», περίοδος 2026.')
  })

  it('leaves a place it has no value for as it is', () => {
    expect(fillText('{days} μέρες', {})).toBe('{days} μέρες')
  })
})
