import { describe, expect, it } from 'vitest'
import { LANGUAGE, LANGUAGES } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { TEXTS } from '../../constants/texts.js'

const GREEK_LETTER = /[\u0370-\u03ff\u1f00-\u1fff]/

function isText(value) {
  return typeof value === 'string' || Array.isArray(value)
}

function partsOf(text) {
  return (Array.isArray(text) ? text : [text]).map((part) => (typeof part === 'string' ? part : part.en))
}

function textsOf(branch, path = []) {
  return Object.entries(branch).flatMap(([key, value]) =>
    isText(value) ? [{ key: [...path, key].join('.'), text: value }] : textsOf(value, [...path, key]),
  )
}

describe('the texts of the site', () => {
  it('has one set of texts for every language of the site', () => {
    expect(Object.keys(TEXTS)).toEqual(LANGUAGES.map(({ code }) => code))
  })

  it('has the same pieces in both languages', () => {
    const greek = textsOf(TEXTS[LANGUAGE.EL]).map(({ key }) => key)
    const english = textsOf(TEXTS[LANGUAGE.EN]).map(({ key }) => key)

    expect(english).toEqual(greek)
  })

  it('has no empty text', () => {
    for (const language of Object.keys(TEXTS)) {
      for (const { key, text } of textsOf(TEXTS[language])) {
        for (const part of partsOf(text)) expect(part.trim(), `${language} ${key}`).not.toBe('')
      }
    }
  })

  it('has no Greek left in the English texts', () => {
    for (const { key, text } of textsOf(TEXTS[LANGUAGE.EN])) {
      expect(partsOf(text).join(''), key).not.toMatch(GREEK_LETTER)
    }
  })

  it('marks as English only words written in Latin letters', () => {
    for (const { key, text } of textsOf(TEXTS[LANGUAGE.EL])) {
      if (!Array.isArray(text)) continue
      for (const part of text) if (typeof part !== 'string') expect(part.en, key).not.toMatch(GREEK_LETTER)
    }
  })

  it('names every page in both languages', () => {
    for (const language of Object.keys(TEXTS)) {
      for (const page of Object.values(PAGE)) expect(TEXTS[language].head[page].title, `${language} ${page}`).toBeTypeOf('string')
    }
  })

  it('carries the agreed words of the landing', () => {
    expect(TEXTS.el.landing.title).toBe('Δες πώς πάνε οι καμπάνιες σου.')
    expect(TEXTS.el.landing.start).toBe('Ξεκίνα')
    expect(partsOf(TEXTS.el.landing.description).join('')).toBe(
      'Φόρτωσε το report και πάρε έτοιμο τον πίνακα: πόσες μέρες έτρεξε κάθε καμπάνια, πόσο ξόδεψε και αν πάει όπως πρέπει.',
    )
    expect(partsOf(TEXTS.el.landing.note).join('')).toBe(
      'Για reports του Google Ads. Χωρίς εγγραφή. Το αρχείο μένει στον browser σου.',
    )
    expect(TEXTS.el.landing.caption).toBe('Παράδειγμα με φανταστικές καμπάνιες.')
    expect(TEXTS.en.landing).toEqual({
      title: 'See how your campaigns are doing.',
      description:
        'Load your report and get a finished table: how many days each campaign ran, what it spent, and whether it is on track.',
      start: 'Start',
      note: 'For Google Ads reports. No sign-up. Your file stays in your browser.',
      caption: 'An example with made-up campaigns.',
    })
  })
})
