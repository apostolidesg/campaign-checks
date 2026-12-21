import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import SiteLayout from '../../components/SiteLayout.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

const render = () => renderWithRouter(SiteLayout, {}, { default: () => h('h1', 'Τίτλος') })

describe('the frame of the site pages', () => {
  it('starts with the skip link, then the name and the languages', async () => {
    const page = await render()

    expect(page).toMatch(/^<div class="site"[^>]*><a href="#main" class="skip-link"[^>]*>Μετάβαση στο περιεχόμενο<\/a>/)
    expect(page).toMatch(/<header class="site-top"[^>]*><a href="\/" class="[^"]*site-name[^"]*"[^>]*>Algiodev<\/a>/)
    expect(page).toMatch(/<nav class="language-pills"[^>]*aria-label="Γλώσσα \/ Language"/)
  })

  it('holds the page in one main area that the skip link reaches', async () => {
    const page = await render()

    expect(page.match(/<main[\s>]/g)).toHaveLength(1)
    expect(page).toMatch(/<main id="main" class="site-main" tabindex="-1"[^>]*>(<!--[^>]*-->)?<h1[^>]*>Τίτλος<\/h1>(<!--[^>]*-->)?<\/main>/)
  })

  it('ends with the footer', async () => {
    const page = await render()

    expect(page).toMatch(/<footer class="site-footer"[\s\S]*<\/footer><\/div>$/)
  })
})
