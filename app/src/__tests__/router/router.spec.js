import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { LANGUAGE } from '../../constants/languages.js'
import { PAGE } from '../../constants/routes.js'
import { TEXTS } from '../../constants/texts.js'
import { createAppRouter } from '../../router/index.js'
import { pageHead } from '../../util/pageHead.js'
import { createMemoryPage } from '../helpers/memoryPage.js'
import { readRepoFile } from '../helpers/siteFiles.js'

function pageAt(address) {
  const { page, language } = createAppRouter(createMemoryHistory(), createMemoryPage()).resolve(address).meta
  return `${page} ${language}`
}

async function siteOpenedAt(address) {
  const page = createMemoryPage()
  const router = createAppRouter(createMemoryHistory(), page)
  await router.push(address)
  await nextTick()
  return { page, router }
}

async function go(router, address) {
  await router.push(address)
  await nextTick()
}

describe('the addresses of the site', () => {
  it('gives each page its own address', () => {
    expect(pageAt('/')).toBe('landing el')
    expect(pageAt('/campaign-checks/')).toBe('tool el')
    expect(pageAt('/aporrito/')).toBe('privacy el')
  })

  it('gives the English pages their addresses under /en/', () => {
    expect(pageAt('/en/')).toBe('landing en')
    expect(pageAt('/en/privacy/')).toBe('privacy en')
    expect(pageAt('/en/campaign-checks/')).toBe('tool en')
  })

  it('finds a page with or without the last slash', () => {
    expect(pageAt('/campaign-checks')).toBe('tool el')
    expect(pageAt('/aporrito')).toBe('privacy el')
    expect(pageAt('/en')).toBe('landing en')
    expect(pageAt('/en/privacy')).toBe('privacy en')
    expect(pageAt('/en/campaign-checks')).toBe('tool en')
  })

  it('answers any other address with the not found page, in the language of the address', () => {
    expect(pageAt('/frontistiria/')).toBe('not-found el')
    expect(pageAt('/campaign-checks/kati/')).toBe('not-found el')
    expect(pageAt('/english/')).toBe('not-found el')
    expect(pageAt('/en/kati/')).toBe('not-found en')
    expect(pageAt('/en/aporrito/')).toBe('not-found en')
    expect(pageAt('/en/campaign-checks/kati/')).toBe('not-found en')
  })

  it('loads the code of a page only when the page is asked for', () => {
    const pages = createAppRouter(createMemoryHistory(), createMemoryPage()).getRoutes()

    expect(pages).toHaveLength(8)
    for (const page of pages) expect(page.components.default).toBeTypeOf('function')
  })

  it('names the tab after the page that opens', async () => {
    const { page, router } = await siteOpenedAt('/')

    await go(router, '/aporrito/')
    await go(router, '/campaign-checks/')
    await go(router, '/frontistiria/')

    expect(page.titles).toEqual([
      TEXTS.el.head.landing.title,
      'Στοιχεία και απόρρητο – Algiodev',
      'Campaign Checks',
      'Η σελίδα δεν βρέθηκε – Algiodev',
    ])
  })

  it('sets the whole head of the page that opens, in its language', async () => {
    const { page, router } = await siteOpenedAt('/')

    await go(router, '/en/')
    await go(router, '/en/privacy/')
    await go(router, '/en/kati/')

    expect(page.heads).toEqual([
      pageHead(PAGE.LANDING, LANGUAGE.EL),
      pageHead(PAGE.LANDING, LANGUAGE.EN),
      pageHead(PAGE.PRIVACY, LANGUAGE.EN),
      pageHead(PAGE.NOT_FOUND, LANGUAGE.EN),
    ])
  })

  it('moves focus to the main heading after a change of page, but not when the site first opens', async () => {
    const { page, router } = await siteOpenedAt('/campaign-checks/')
    expect(page.timesHeadingTookFocus).toBe(0)

    await go(router, '/')
    expect(page.timesHeadingTookFocus).toBe(1)

    await go(router, '/aporrito/')
    expect(page.timesHeadingTookFocus).toBe(2)
  })

  it('moves focus to the main heading after a change of language', async () => {
    const { page, router } = await siteOpenedAt('/')

    await go(router, '/en/')

    expect(page.timesHeadingTookFocus).toBe(1)
  })

  it('leaves the title and the focus to the tool while only the part after the # changes', async () => {
    const { page, router } = await siteOpenedAt('/')
    await go(router, '/campaign-checks/')

    await go(router, '/campaign-checks/#tables')
    await go(router, '/campaign-checks/#import')

    expect(page.titles).toEqual([TEXTS.el.head.landing.title, 'Campaign Checks'])
    expect(page.timesHeadingTookFocus).toBe(1)
  })
})

describe('the tool in two languages', () => {
  it('leaves the title and the focus to the tool while only the part after the # changes, in English too', async () => {
    const { page, router } = await siteOpenedAt('/en/campaign-checks/')

    await go(router, '/en/campaign-checks/#tables')
    await go(router, '/en/campaign-checks/#help')

    expect(page.heads).toEqual([pageHead(PAGE.TOOL, LANGUAGE.EN)])
    expect(page.timesHeadingTookFocus).toBe(0)
  })

  it('sets the head again and moves focus to the heading when the language of the tool changes', async () => {
    const { page, router } = await siteOpenedAt('/campaign-checks/#tables')

    await go(router, '/en/campaign-checks/#tables')

    expect(page.heads).toEqual([pageHead(PAGE.TOOL, LANGUAGE.EL), pageHead(PAGE.TOOL, LANGUAGE.EN)])
    expect(page.heads[1].language).toBe('en')
    expect(page.heads[1].robots).toBe('noindex')
    expect(page.timesHeadingTookFocus).toBe(1)
  })
})

describe('the page shell, for the moment before the app starts', () => {
  const shell = readRepoFile('app/index.html')
  const greekLanding = pageHead(PAGE.LANDING, LANGUAGE.EL)

  it('is in Greek and carries the title and the description of the Greek landing', () => {
    expect(shell).toContain('<html lang="el">')
    expect(shell).toContain(`<title>${greekLanding.title}</title>`)
    expect(shell).toContain(`<meta name="description" content="${greekLanding.description}" data-page-head />`)
  })

  it('says nothing to search engines that a page could not take back', () => {
    expect(shell).not.toMatch(/name="robots"/)
    expect(shell).not.toMatch(/rel="canonical"/)
    expect(shell).not.toMatch(/rel="alternate"/)
  })
})
