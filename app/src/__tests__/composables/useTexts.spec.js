import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { useTexts } from '../../composables/useTexts.js'
import { PAGE } from '../../constants/routes.js'
import { TEXTS } from '../../constants/texts.js'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from '../helpers/memoryPage.js'

async function textsAt(address) {
  let seen
  const Probe = {
    setup() {
      seen = useTexts()
      return () => null
    },
  }
  const router = createAppRouter(createMemoryHistory(), createMemoryPage())
  const app = createSSRApp(Probe).use(router)
  if (address !== undefined) {
    await router.push(address)
    await router.isReady()
  }
  await renderToString(app)
  return seen
}

describe('the texts a page reads', () => {
  it('are Greek at a Greek address', async () => {
    const { language, texts } = await textsAt('/aporrito/')

    expect(language.value).toBe('el')
    expect(texts.value).toBe(TEXTS.el)
  })

  it('are English at an address under /en/', async () => {
    const { language, texts } = await textsAt('/en/')

    expect(language.value).toBe('en')
    expect(texts.value).toBe(TEXTS.en)
    expect(texts.value.landing.start).toBe('Start')
  })

  it('are Greek before the first page is known', async () => {
    const { language, texts } = await textsAt(undefined)

    expect(language.value).toBe('el')
    expect(texts.value).toBe(TEXTS.el)
  })

  it('lead to each page in the language of the address', async () => {
    const greek = await textsAt('/')
    const english = await textsAt('/en/')

    expect(greek.pathTo(PAGE.PRIVACY)).toBe('/aporrito/')
    expect(english.pathTo(PAGE.PRIVACY)).toBe('/en/privacy/')
    expect(english.pathTo(PAGE.LANDING)).toBe('/en/')
    expect(greek.pathTo(PAGE.TOOL)).toBe('/campaign-checks/')
    expect(english.pathTo(PAGE.TOOL)).toBe('/en/campaign-checks/')
  })

  it('offer the same page in each language', async () => {
    const { languages } = await textsAt('/en/privacy/')

    expect(languages.value).toEqual([
      { code: 'el', short: 'ελ', name: 'Ελληνικά', path: '/aporrito/' },
      { code: 'en', short: 'en', name: 'English', path: '/en/privacy/' },
    ])
  })

  it('offer the tool in the other language at the same part of it', async () => {
    const { languages } = await textsAt('/campaign-checks/#tables')

    expect(languages.value.map(({ path }) => path)).toEqual(['/campaign-checks/#tables', '/en/campaign-checks/#tables'])
  })

  it('offer the landing of each language from a page that is not found', async () => {
    const { language, languages } = await textsAt('/en/kati/')

    expect(language.value).toBe('en')
    expect(languages.value.map(({ path }) => path)).toEqual(['/', '/en/'])
  })
})
