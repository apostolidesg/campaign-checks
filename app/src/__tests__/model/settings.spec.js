import { describe, expect, it } from 'vitest'
import { isPauseLength, settingsFrom } from '../../model/settings.js'

describe('the settings of the page', () => {
  it('start with a pause of seven quiet days', () => {
    expect(settingsFrom(undefined)).toEqual({ shortestPauseInDays: 7 })
    expect(settingsFrom({})).toEqual({ shortestPauseInDays: 7 })
  })

  it('keep a number of days that makes sense', () => {
    expect(settingsFrom({ shortestPauseInDays: 10 })).toEqual({ shortestPauseInDays: 10 })
    expect(settingsFrom({ shortestPauseInDays: 1 })).toEqual({ shortestPauseInDays: 1 })
  })

  it('go back to seven when the number does not', () => {
    for (const wrong of [0, -3, 2.5, '10', null, Number.NaN]) {
      expect(settingsFrom({ shortestPauseInDays: wrong })).toEqual({ shortestPauseInDays: 7 })
    }
    expect(settingsFrom('ten')).toEqual({ shortestPauseInDays: 7 })
    expect(settingsFrom(null)).toEqual({ shortestPauseInDays: 7 })
  })

  it('keep nothing they do not know', () => {
    expect(settingsFrom({ shortestPauseInDays: 10, somethingElse: true })).toEqual({ shortestPauseInDays: 10 })
  })

  it('know a pause length from anything else', () => {
    expect(isPauseLength(3)).toBe(true)
    expect(isPauseLength(0)).toBe(false)
    expect(isPauseLength(1.5)).toBe(false)
    expect(isPauseLength(null)).toBe(false)
  })
})
