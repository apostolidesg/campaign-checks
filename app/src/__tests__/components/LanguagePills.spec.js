import { describe, expect, it } from 'vitest'
import LanguagePills from '../../components/LanguagePills.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

function links(page) {
  return page.match(/<a [^>]*>[\s\S]*?<\/a>/g)
}

describe('the language pills', () => {
  it('show ελ and en, each named in full and in its own language', async () => {
    const [greek, english] = links(await renderWithRouter(LanguagePills))

    expect(greek).toMatch(/href="\/"/)
    expect(greek).toMatch(/lang="el"/)
    expect(greek).toMatch(/hreflang="el"/)
    expect(greek).toMatch(/<span class="language-pill-shape" aria-hidden="true"[^>]*>ελ<\/span>/)
    expect(greek).toMatch(/<span class="visually-hidden"[^>]*>Ελληνικά<\/span>/)

    expect(english).toMatch(/href="\/en\/"/)
    expect(english).toMatch(/lang="en"/)
    expect(english).toMatch(/>en<\/span>/)
    expect(english).toMatch(/>English<\/span>/)
  })

  it('mark the language of the page, Greek unless told otherwise', async () => {
    const [greek, english] = links(await renderWithRouter(LanguagePills))

    expect(greek).toMatch(/aria-current="true"/)
    expect(greek).toContain('language-pill--active')
    expect(english).not.toMatch(/aria-current/)
  })

  it('move the mark when the page is in English', async () => {
    const [greek, english] = links(await renderWithRouter(LanguagePills, { language: 'en' }))

    expect(greek).not.toMatch(/aria-current/)
    expect(english).toMatch(/aria-current="true"/)
  })
})
