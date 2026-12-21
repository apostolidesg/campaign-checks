import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { PAGE_TITLE, PATH, ROUTE } from '../../constants/routes.js'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from '../helpers/memoryPage.js'
import { readRepoFile } from '../helpers/siteFiles.js'

function pageAt(address) {
  return createAppRouter(createMemoryHistory(), createMemoryPage()).resolve(address).name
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
    expect(pageAt('/')).toBe(ROUTE.LANDING)
    expect(pageAt('/campaign-checks/')).toBe(ROUTE.TOOL)
    expect(pageAt('/aporrito/')).toBe(ROUTE.PRIVACY)
  })

  it('finds a page with or without the last slash', () => {
    expect(pageAt('/campaign-checks')).toBe(ROUTE.TOOL)
    expect(pageAt('/aporrito')).toBe(ROUTE.PRIVACY)
  })

  it('answers any other address with the not found page', () => {
    expect(pageAt('/frontistiria/')).toBe(ROUTE.NOT_FOUND)
    expect(pageAt('/campaign-checks/kati/')).toBe(ROUTE.NOT_FOUND)
  })

  it('links with the address that ends in a slash', () => {
    expect(PATH).toEqual({ LANDING: '/', TOOL: '/campaign-checks/', PRIVACY: '/aporrito/' })
  })

  it('loads the code of a page only when the page is asked for', () => {
    const pages = createAppRouter(createMemoryHistory(), createMemoryPage()).getRoutes()

    expect(pages).toHaveLength(4)
    for (const page of pages) expect(page.components.default).toBeTypeOf('function')
  })

  it('names the tab after the page that opens', async () => {
    const { page, router } = await siteOpenedAt('/')

    await go(router, '/aporrito/')
    await go(router, '/campaign-checks/')
    await go(router, '/frontistiria/')

    expect(page.titles).toEqual([
      'Algiodev',
      'Στοιχεία και απόρρητο – Algiodev',
      'Campaign Checks',
      'Η σελίδα δεν βρέθηκε – Algiodev',
    ])
  })

  it('gives the page shell the title of the landing, for the moment before the app starts', () => {
    expect(readRepoFile('app/index.html')).toContain(`<title>${PAGE_TITLE[ROUTE.LANDING]}</title>`)
  })

  it('moves focus to the main heading after a change of page, but not when the site first opens', async () => {
    const { page, router } = await siteOpenedAt('/campaign-checks/')
    expect(page.timesHeadingTookFocus).toBe(0)

    await go(router, '/')
    expect(page.timesHeadingTookFocus).toBe(1)

    await go(router, '/aporrito/')
    expect(page.timesHeadingTookFocus).toBe(2)
  })

  it('leaves the title and the focus to the tool while only the part after the # changes', async () => {
    const { page, router } = await siteOpenedAt('/')
    await go(router, '/campaign-checks/')

    await go(router, '/campaign-checks/#tables')
    await go(router, '/campaign-checks/#import')

    expect(page.titles).toEqual(['Algiodev', 'Campaign Checks'])
    expect(page.timesHeadingTookFocus).toBe(1)
  })
})
