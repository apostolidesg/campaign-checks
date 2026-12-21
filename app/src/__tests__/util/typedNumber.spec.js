import { describe, expect, it } from 'vitest'
import { parseTypedNumber, toDraft } from '../../util/typedNumber.js'

describe('a total typed by hand', () => {
  it('reads Greek and English ways of writing a number', () => {
    expect(parseTypedNumber('10000')).toBe(10000)
    expect(parseTypedNumber('10.000')).toBe(10000)
    expect(parseTypedNumber('30,556')).toBe(30556)
    expect(parseTypedNumber('5.500,50')).toBe(5500.5)
    expect(parseTypedNumber('5,500.50')).toBe(5500.5)
    expect(parseTypedNumber('5500,5')).toBe(5500.5)
    expect(parseTypedNumber('5500.50')).toBe(5500.5)
    expect(parseTypedNumber('1.234.567')).toBe(1234567)
    expect(parseTypedNumber('0,5')).toBe(0.5)
    expect(parseTypedNumber('0.500')).toBe(0.5)
    expect(parseTypedNumber('1234.567')).toBe(1234.567)
    expect(parseTypedNumber(' 7 500 € ')).toBe(7500)
  })

  it('tells an empty cell from a wrong one', () => {
    expect(parseTypedNumber('')).toBeNull()
    expect(parseTypedNumber('   ')).toBeNull()
    expect(parseTypedNumber('abc')).toBeNaN()
    expect(parseTypedNumber('-500')).toBeNaN()
    expect(parseTypedNumber('5..5')).toBeNaN()
    expect(parseTypedNumber('1,2.3,4')).toBeNaN()
  })

  it('shows the number for editing with a decimal comma', () => {
    expect(toDraft(5500.5)).toBe('5500,5')
    expect(toDraft(30556)).toBe('30556')
    expect(toDraft(null)).toBe('')
  })
})
