import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COMPANY_REGISTER_NUMBER, COMPANY_TAX_NUMBER } from '../../constants/company.js'
import { CONTACT_EMAIL } from '../../constants/site.js'
import { TEXTS } from '../../constants/texts.js'

const START_OVER_BUTTON = new URL('../../components/StartOver.vue', import.meta.url)

function plain(text) {
  return (Array.isArray(text) ? text : [text]).map((part) => (typeof part === 'string' ? part : part.en)).join('')
}

function allTextOf(branch) {
  return Object.values(branch)
    .map((value) => (typeof value === 'string' || Array.isArray(value) ? plain(value) : allTextOf(value)))
    .join('\n')
}

describe('the details of the company on the privacy page', () => {
  it('are the same six, in the same order, in both languages', () => {
    for (const language of ['el', 'en']) {
      expect(Object.keys(TEXTS[language].privacy.company.rows), language).toEqual([
        'name',
        'seat',
        'taxNumber',
        'registerNumber',
        'contact',
        'email',
      ])
    }
  })

  it('print the numbers of the company from one place, whole', () => {
    expect(COMPANY_TAX_NUMBER).toMatch(/^\d{9}$/)
    expect(COMPANY_REGISTER_NUMBER).toMatch(/^\d{12}$/)
    for (const language of ['el', 'en']) {
      const { taxNumber, registerNumber, email } = TEXTS[language].privacy.company.rows

      expect(taxNumber.value, language).toBe(COMPANY_TAX_NUMBER)
      expect(registerNumber.value, language).toBe(COMPANY_REGISTER_NUMBER)
      expect(plain(email.value), language).toBe(CONTACT_EMAIL)
    }
  })

  it('give every detail a label and a value', () => {
    for (const language of ['el', 'en']) {
      for (const [key, { label, value }] of Object.entries(TEXTS[language].privacy.company.rows)) {
        expect(plain(label).trim(), `${language} ${key}`).not.toBe('')
        expect(plain(value).trim(), `${language} ${key}`).not.toBe('')
      }
    }
  })
})

describe('what the privacy page says', () => {
  it('has the same sections in both languages, each with a title and at least one paragraph', () => {
    const greek = TEXTS.el.privacy.sections
    const english = TEXTS.en.privacy.sections

    expect(Object.keys(english)).toEqual(Object.keys(greek))
    expect(Object.keys(greek)).toEqual(['report', 'notDone', 'hosting', 'mail', 'basis', 'rights'])
    for (const section of [...Object.values(greek), ...Object.values(english)]) {
      expect(plain(section.title).trim()).not.toBe('')
      expect(Object.keys(section.paragraphs).length).toBeGreaterThanOrEqual(1)
    }
  })

  it('names the button that deletes the kept report the way the tool names it', () => {
    const label = readFileSync(START_OVER_BUTTON, 'utf8').match(/label="([^"]+)"/)[1]

    expect(plain(TEXTS.el.privacy.sections.report.paragraphs.kept)).toContain(`«${label}»`)
  })

  it('says where to write, and where to complain, in both languages', () => {
    for (const language of ['el', 'en']) {
      const rights = allTextOf(TEXTS[language].privacy.sections.rights)

      expect(rights, language).toContain(CONTACT_EMAIL)
      expect(rights, language).toContain('dpa.gr')
    }
  })

  it('says when it was last brought up to date', () => {
    expect(TEXTS.el.privacy.updated).toMatch(/^Τελευταία ενημέρωση: \S+ \d{4}\.$/)
    expect(TEXTS.en.privacy.updated).toMatch(/^Last updated: \S+ \d{4}\.$/)
  })
})
