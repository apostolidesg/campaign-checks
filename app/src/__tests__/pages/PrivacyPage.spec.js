import { describe, expect, it } from 'vitest'
import { COMPANY_REGISTER_NUMBER, COMPANY_TAX_NUMBER } from '../../constants/company.js'
import PrivacyPage from '../../pages/PrivacyPage.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

const withoutMarkers = (html) => html.replace(/<!--[^>]*-->/g, '')
const render = async (address) => withoutMarkers(await renderWithRouter(PrivacyPage, { address }))

describe('the details and privacy page', () => {
  it('has one title, then a heading for the company and for each part', async () => {
    const page = await render('/aporrito/')

    expect(page.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(page).toMatch(/<h1 class="privacy-title"[^>]*>Στοιχεία και απόρρητο<\/h1>/)
    expect(page.match(/<h2[\s>]/g)).toHaveLength(7)
    expect(page).toMatch(/<h2 id="privacy-company"[^>]*>Ποιοι είμαστε<\/h2>/)
    expect(page).toMatch(/<h2 id="privacy-report"[^>]*>Το <span lang="en">report<\/span> σου<\/h2>/)
  })

  it('lists the company’s details as terms and values, with both numbers', async () => {
    const page = await render('/aporrito/')

    expect(page.match(/<dt[\s>]/g)).toHaveLength(6)
    expect(page).toContain(COMPANY_TAX_NUMBER)
    expect(page).toContain(COMPANY_REGISTER_NUMBER)
    expect(page).toMatch(/<a href="mailto:info@algiodev.gr" class="privacy-link"[^>]*><span lang="en">info@algiodev.gr<\/span><\/a>/)
  })

  it('links only to the site’s own pages and to the company’s email', async () => {
    const page = await render('/aporrito/')
    const targets = [...page.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href]) => href)

    for (const href of targets) expect(href).toMatch(/^(\/|#|mailto:info@algiodev\.gr$)/)
    expect(page).not.toMatch(/href="[^"]*dpa\.gr/)
    expect(page).not.toMatch(/<form|<input/)
  })

  it('speaks English under /en/, and leads to the English home', async () => {
    const page = await render('/en/privacy/')

    expect(page).toMatch(/<h1 class="privacy-title"[^>]*>Company and privacy<\/h1>/)
    expect(page.match(/<h2[\s>]/g)).toHaveLength(7)
    expect(page).toMatch(/<a href="\/en\/" class="[^"]*privacy-home[^"]*"[^>]*>Home<\/a>/)
  })
})
