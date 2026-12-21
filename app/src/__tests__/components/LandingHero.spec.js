import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import LandingHero from '../../components/LandingHero.vue'

const PROPS = {
  title: 'Δες πώς πάνε οι καμπάνιες σου.',
  description: ['Φόρτωσε το ', { en: 'report' }, ' και πάρε έτοιμο τον πίνακα.'],
  startLabel: 'Ξεκίνα',
  startTo: '/campaign-checks/',
  note: ['Το αρχείο μένει στον ', { en: 'browser' }, ' σου.'],
}

async function render(slot) {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:any(.*)*', component: { render: () => null } }] })
  const html = await renderToString(createSSRApp({ render: () => h(LandingHero, PROPS, slot) }).use(router))
  return html.replace(/<!--[^>]*-->/g, '')
}

describe('the top of the landing', () => {

  it('has one main heading, the description and the small line', async () => {
    const page = await render()

    expect(page.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(page).toMatch(/<h1 class="hero-title"[^>]*>Δες πώς πάνε οι καμπάνιες σου.<\/h1>/)
    expect(page).toMatch(/<p class="hero-description"[^>]*>Φόρτωσε το <span lang="en">report<\/span> και πάρε έτοιμο τον πίνακα.<\/p>/)
    expect(page).toMatch(/<p class="hero-note"[^>]*>Το αρχείο μένει στον <span lang="en">browser<\/span> σου.<\/p>/)
  })

  it('leads to the tool with one button, its arrow hidden from screen readers', async () => {
    const page = await render()

    expect(page).toMatch(/<a href="\/campaign-checks\/" class="[^"]*hero-start[^"]*"[^>]*>Ξεκίνα <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"/)
    expect(page.match(/<a /g)).toHaveLength(1)
  })

  it('holds no form and no field', async () => {
    const page = await render()

    expect(page).not.toMatch(/<form|<input|<select|<textarea/)
  })

  it('places what comes below inside it', async () => {
    const page = await render({ default: () => h('figure', 'παράδειγμα') })

    expect(page).toMatch(/<\/p><figure>παράδειγμα<\/figure><\/div>$/)
  })
})
