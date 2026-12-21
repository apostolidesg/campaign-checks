import { describe, expect, it } from 'vitest'
import LanguagePills from '../../components/LanguagePills.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

async function linksAt(address) {
  const page = await renderWithRouter(LanguagePills, { address })
  return { page, links: page.match(/<a [^>]*>[\s\S]*?<\/a>/g) }
}

describe('the language pills', () => {
  it('show ελ and en, each named in full and in its own language', async () => {
    const { links: [greek, english] } = await linksAt('/')

    expect(greek).toMatch(/lang="el"/)
    expect(greek).toMatch(/hreflang="el"/)
    expect(greek).toMatch(/<span class="language-pill-shape" aria-hidden="true"[^>]*>ελ<\/span>/)
    expect(greek).toMatch(/<span class="visually-hidden"[^>]*>Ελληνικά<\/span>/)

    expect(english).toMatch(/lang="en"/)
    expect(english).toMatch(/>en<\/span>/)
    expect(english).toMatch(/>English<\/span>/)
  })

  it('lead to the same page in the other language', async () => {
    const landing = await linksAt('/')
    const privacy = await linksAt('/en/privacy/')

    expect(landing.links[0]).toMatch(/href="\/"/)
    expect(landing.links[1]).toMatch(/href="\/en\/"/)
    expect(privacy.links[0]).toMatch(/href="\/aporrito\/"/)
    expect(privacy.links[1]).toMatch(/href="\/en\/privacy\/"/)
  })

  it('mark the language of the page', async () => {
    const greekPage = await linksAt('/')
    const englishPage = await linksAt('/en/')

    expect(greekPage.links[0]).toMatch(/aria-current="true"/)
    expect(greekPage.links[0]).toContain('language-pill--active')
    expect(greekPage.links[1]).not.toMatch(/aria-current/)
    expect(englishPage.links[0]).not.toMatch(/aria-current/)
    expect(englishPage.links[1]).toMatch(/aria-current="true"/)
  })

  it('are named in the language of the page', async () => {
    expect((await linksAt('/')).page).toMatch(/aria-label="Γλώσσα \/ Language"/)
    expect((await linksAt('/en/')).page).toMatch(/aria-label="Language"/)
  })
})
