import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import SiteLayout from '../../components/SiteLayout.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

const render = (address = '/') => renderWithRouter(SiteLayout, { slots: { default: () => h('h1', 'Τίτλος') }, address })

describe('the frame of the site pages', () => {
  it('starts with the skip link, then the name and the languages', async () => {
    const page = await render()

    expect(page).toMatch(/^<div class="site"[^>]*><a href="#main" class="skip-link"[^>]*>Μετάβαση στο περιεχόμενο<\/a>/)
    expect(page).toMatch(/<header class="site-top"[^>]*><a [^>]*href="\/"[^>]*class="[^"]*site-name[^"]*"[^>]*>Algiodev<\/a>/)
    expect(page).toMatch(/<nav class="language-pills"[^>]*aria-label="Γλώσσα \/ Language"/)
  })

  it('holds the page in one main area that the skip link reaches', async () => {
    const page = await render()

    expect(page.match(/<main[\s>]/g)).toHaveLength(1)
    expect(page).toMatch(/<main id="main" class="site-main" tabindex="-1"[^>]*>(<!--[^>]*-->)?<h1[^>]*>Τίτλος<\/h1>(<!--[^>]*-->)?<\/main>/)
  })

  it('skips to the content in English on an English page, and the name leads to the English home', async () => {
    const page = await render('/en/privacy/')

    expect(page).toMatch(/<a href="#main" class="skip-link"[^>]*>Skip to content<\/a>/)
    expect(page).toMatch(/<a [^>]*href="\/en\/"[^>]*class="[^"]*site-name[^"]*"[^>]*>Algiodev<\/a>/)
  })

  it('ends with the footer', async () => {
    const page = await render()

    expect(page).toMatch(/<footer class="site-footer"[\s\S]*<\/footer><\/div>$/)
  })
})
