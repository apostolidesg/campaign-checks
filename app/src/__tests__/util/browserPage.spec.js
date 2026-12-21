import { afterEach, describe, expect, it, vi } from 'vitest'
import { LANGUAGE } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { browserPage } from '../../util/browserPage.js'
import { headTags, pageHead } from '../../util/pageHead.js'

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

function tagIn(head, tag, attributes) {
  const element = {
    tag,
    attributes: { ...attributes },
    setAttribute: (name, value) => {
      element.attributes[name] = String(value)
    },
    remove: () => {
      head.children = head.children.filter((child) => child !== element)
    },
  }
  return element
}

function documentWithHead(children) {
  const head = {
    children: [],
    asked: [],
    querySelectorAll: (selector) => {
      head.asked.push(selector)
      return head.children.filter((child) => 'data-page-head' in child.attributes)
    },
    append: (element) => {
      head.children.push(element)
    },
  }
  head.children = children.map(({ tag, attributes }) => tagIn(head, tag, attributes))
  const fake = {
    title: '',
    documentElement: { lang: 'el' },
    head,
    createElement: (tag) => tagIn(head, tag, {}),
  }
  vi.stubGlobal('document', fake)
  return fake
}

function written(fake) {
  return fake.head.children.map(({ tag, attributes }) => ({ tag, attributes }))
}

const ICON = { tag: 'link', attributes: { rel: 'icon', href: '/favicon.svg' } }
const SHELL_DESCRIPTION = { tag: 'meta', attributes: { name: 'description', content: 'Από το κέλυφος', 'data-page-head': '' } }

function marked(tags) {
  return tags.map(({ tag, attributes }) => ({ tag, attributes: { ...attributes, 'data-page-head': '' } }))
}

afterEach(() => vi.unstubAllGlobals())

describe('the head of the page in the browser', () => {
  it('writes the title of the tab and the language of the page', () => {
    const fake = documentWithHead([ICON])

    browserPage().setHead(pageHead(PAGE.LANDING, LANGUAGE.EN))

    expect(fake.title).toBe(pageHead(PAGE.LANDING, LANGUAGE.EN).title)
    expect(fake.documentElement.lang).toBe('en')
  })

  it('writes the tags of the page in the place of the ones the shell came with', () => {
    const fake = documentWithHead([ICON, SHELL_DESCRIPTION])
    const head = pageHead(PAGE.LANDING, LANGUAGE.EN)

    browserPage().setHead(head)

    expect(fake.head.asked).toEqual(['[data-page-head]'])
    expect(written(fake)).toEqual([ICON, ...marked(headTags(head))])
  })

  it('leaves no tag of the page before behind', () => {
    const fake = documentWithHead([ICON, SHELL_DESCRIPTION])

    browserPage().setHead(pageHead(PAGE.LANDING, LANGUAGE.EL))
    browserPage().setHead(pageHead(PAGE.NOT_FOUND, LANGUAGE.EL))

    expect(written(fake)).toEqual([ICON, ...marked([{ tag: 'meta', attributes: { name: 'robots', content: 'noindex' } }])])
  })
})

describe('the page in the browser', () => {
  it('asks the server for an address afresh', () => {
    const asked = []
    vi.stubGlobal('window', { location: { assign: (address) => asked.push(address) } })

    browserPage().openAfresh('/campaign-checks/#tables')

    expect(asked).toEqual(['/campaign-checks/#tables'])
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
