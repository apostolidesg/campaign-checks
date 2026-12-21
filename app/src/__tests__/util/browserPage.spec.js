import { afterEach, describe, expect, it, vi } from 'vitest'
import { browserPage } from '../../util/browserPage.js'

function headingWith(attributes) {
  const heading = {
    attributes,
    tookFocus: false,
    hasAttribute: (name) => name in attributes,
    setAttribute: (name, value) => {
      attributes[name] = String(value)
    },
    focus: () => {
      heading.tookFocus = true
    },
  }
  return heading
}

function documentWith(heading) {
  const asked = []
  const fake = {
    title: '',
    asked,
    querySelector: (selector) => {
      asked.push(selector)
      return heading
    },
  }
  vi.stubGlobal('document', fake)
  return fake
}

afterEach(() => vi.unstubAllGlobals())

describe('the page in the browser', () => {
  it('writes the title of the tab', () => {
    const fake = documentWith(null)

    browserPage().setTitle('Algiodev')

    expect(fake.title).toBe('Algiodev')
  })

  it('puts focus on the main heading, which it first lets take focus', () => {
    const heading = headingWith({})
    const fake = documentWith(heading)

    browserPage().focusMainHeading()

    expect(fake.asked).toEqual(['main h1'])
    expect(heading.attributes.tabindex).toBe('-1')
    expect(heading.tookFocus).toBe(true)
  })

  it('leaves alone a heading that says for itself how it takes focus', () => {
    const heading = headingWith({ tabindex: '0' })
    documentWith(heading)

    browserPage().focusMainHeading()

    expect(heading.attributes.tabindex).toBe('0')
    expect(heading.tookFocus).toBe(true)
  })

  it('does nothing on a page without a main heading', () => {
    documentWith(null)

    expect(() => browserPage().focusMainHeading()).not.toThrow()
  })
})
