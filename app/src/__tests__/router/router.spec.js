import { describe, expect, it } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import { PATH, ROUTE } from '../../constants/routes.js'
import { createAppRouter } from '../../router/index.js'

function pageAt(address) {
  return createAppRouter(createMemoryHistory()).resolve(address).name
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
    const pages = createAppRouter(createMemoryHistory()).getRoutes()

    expect(pages).toHaveLength(4)
    for (const page of pages) expect(page.components.default).toBeTypeOf('function')
  })
})
