import { describe, expect, it } from 'vitest'
import SiteFooter from '../../components/SiteFooter.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

describe('the footer', () => {
  it('names the company and its town', async () => {
    const page = await renderWithRouter(SiteFooter, { address: '/' })

    expect(page).toMatch(/<span[^>]*>ALGIO DEV Ε.Ε.<\/span>/)
    expect(page).toMatch(/<span[^>]*>Βριλήσσια<\/span>/)
  })

  it('links to the details and privacy page, and to the email', async () => {
    const page = await renderWithRouter(SiteFooter, { address: '/' })

    expect(page).toMatch(/<a href="\/aporrito\/"[^>]*>Στοιχεία και απόρρητο<\/a>/)
    expect(page).toMatch(/<a href="mailto:info@algiodev.gr" class="site-footer-link" lang="en"[^>]*>info@algiodev.gr<\/a>/)
  })

  it('speaks English on an English page, and links to the English privacy page', async () => {
    const page = await renderWithRouter(SiteFooter, { address: '/en/' })

    expect(page).toMatch(/<span[^>]*>ALGIO DEV E.E.<\/span>/)
    expect(page).toMatch(/<span[^>]*>Vrilissia<\/span>/)
    expect(page).toMatch(/<a href="\/en\/privacy\/"[^>]*>Company and privacy<\/a>/)
  })
})
