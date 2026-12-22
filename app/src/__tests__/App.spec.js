import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import App from '../App.vue'
import { createAppRouter } from '../router/index.js'
import { createMemoryPage } from './helpers/memoryPage.js'
import { createMemoryStorage } from './helpers/memoryStorage.js'

async function siteAt(address) {
  vi.stubGlobal('window', { localStorage: createMemoryStorage() })
  const router = createAppRouter(createMemoryHistory(), createMemoryPage())
  const app = createSSRApp(App).use(router)
  await router.push(address)
  await router.isReady()
  return renderToString(app)
}

const GREEK_LETTER = /[\u0370-\u03ff\u1f00-\u1fff]/

function withoutGreekPill(page) {
  return page.replace(/<a [^>]*lang="el"[^>]*>[\s\S]*?<\/a>/, '')
}

function mainHeadings(page) {
  return page.match(/<h1[\s>]/g) ?? []
}

afterEach(() => vi.unstubAllGlobals())

describe('the site', () => {
  it('opens on the landing, which leads to the tool', async () => {
    const page = await siteAt('/')

    expect(page).toContain('Δες πώς πάνε οι καμπάνιες σου.')
    expect(page).toMatch(/<a[^>]*href="\/campaign-checks\/"[^>]*>\s*Ξεκίνα\s*<svg[^>]*aria-hidden="true"/)
    expect(page).not.toContain('Δεν έχει φορτωθεί report ακόμα')
  })

  it('shows the tool at its own address', async () => {
    const page = await siteAt('/campaign-checks/')

    expect(page).toContain('Campaign Checks')
    expect(page).toContain('Δεν έχει φορτωθεί report ακόμα')
  })

  it('keeps the address the details and privacy page has today', async () => {
    const page = await siteAt('/aporrito/')

    expect(page).toContain('Στοιχεία και απόρρητο')
    expect(page).toMatch(/<a[^>]*href="\/"[^>]*>/)
  })

  it('says so when an address leads nowhere, and offers the way home', async () => {
    const page = await siteAt('/frontistiria/')

    expect(page).toContain('Η σελίδα δεν βρέθηκε')
    expect(page).toMatch(/<a[^>]*href="\/"[^>]*>/)
  })

  it('gives every page one main heading inside one main area', async () => {
    for (const address of ['/', '/campaign-checks/', '/aporrito/', '/frontistiria/', '/en/', '/en/campaign-checks/', '/en/privacy/', '/en/kati/']) {
      const page = await siteAt(address)

      expect(mainHeadings(page), address).toHaveLength(1)
      expect(page.match(/<main[\s>]/g), address).toHaveLength(1)
    }
  })

  it('speaks only English at the English addresses, apart from the pill that leads to Greek', async () => {
    for (const address of ['/en/', '/en/privacy/', '/en/kati/']) {
      const page = await siteAt(address)

      expect(withoutGreekPill(page), address).not.toMatch(GREEK_LETTER)
      expect(page, address).toMatch(/<a [^>]*aria-current="true"[^>]*lang="en"|<a [^>]*lang="en"[^>]*aria-current="true"/)
    }
  })

  it('shows the English landing, with the example in English', async () => {
    const page = await siteAt('/en/')

    expect(page).toContain('See how your campaigns are doing.')
    expect(page).toMatch(/<a[^>]*href="\/en\/campaign-checks\/"[^>]*>\s*Start\s*<svg/)
    expect(page).toContain('YouTube · Spring')
    expect(page).toContain('An example with made-up campaigns.')
  })
})
