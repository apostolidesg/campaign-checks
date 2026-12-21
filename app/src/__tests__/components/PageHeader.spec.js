import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import PageHeader from '../../components/PageHeader.vue'

const render = (props, actions) =>
  renderToString(createSSRApp({ render: () => h(PageHeader, props, actions ? { actions } : undefined) }))

describe('the page header', () => {
  it('shows one title that takes focus, the description and the facts line', async () => {
    const page = await render({ title: 'Πίνακες', description: 'Μία πρόταση.', meta: 'report.csv · περίοδος 2026' })

    expect(page).toMatch(/<h1 class="page-title" tabindex="-1"[^>]*>Πίνακες<\/h1>/)
    expect(page).toContain('<p class="page-description"')
    expect(page).toContain('Μία πρόταση.')
    expect(page).toContain('report.csv · περίοδος 2026')
  })

  it('leaves out what a page does not have', async () => {
    const page = await render({ title: 'Πώς δουλεύει' })

    expect(page).not.toContain('page-description')
    expect(page).not.toContain('page-meta')
    expect(page).not.toContain('page-actions')
  })

  it('puts the actions next to the title', async () => {
    const page = await render({ title: 'Πίνακες' }, () => h('button', 'Κατέβασε το Excel'))

    expect(page).toMatch(/<div class="page-actions"[^>]*>(<!--\[-->)?<button>Κατέβασε το Excel<\/button>/)
  })
})
