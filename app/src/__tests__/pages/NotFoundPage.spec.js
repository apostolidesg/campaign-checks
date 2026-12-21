import { describe, expect, it } from 'vitest'
import NotFoundPage from '../../pages/NotFoundPage.vue'
import { renderWithRouter } from '../helpers/renderWithRouter.js'

describe('the not found page', () => {
  it('says the address leads nowhere and offers the way home, in Greek', async () => {
    const page = await renderWithRouter(NotFoundPage, { address: '/frontistiria/' })

    expect(page).toMatch(/<h1 class="not-found-title"[^>]*>Η σελίδα δεν βρέθηκε<\/h1>/)
    expect(page).toContain('Αυτή η διεύθυνση δεν οδηγεί σε κάποια σελίδα.')
    expect(page).toMatch(/<a href="\/" class="[^"]*not-found-home[^"]*"[^>]*>Πήγαινε στην αρχική<\/a>/)
  })

  it('does the same in English under /en/, leading to the English home', async () => {
    const page = await renderWithRouter(NotFoundPage, { address: '/en/kati/' })

    expect(page).toMatch(/<h1 class="not-found-title"[^>]*>Page not found<\/h1>/)
    expect(page).toMatch(/<a href="\/en\/" class="[^"]*not-found-home[^"]*"[^>]*>Go to the home page<\/a>/)
  })
})
