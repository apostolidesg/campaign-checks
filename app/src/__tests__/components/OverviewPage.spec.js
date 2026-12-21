import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import OverviewPage from '../../components/OverviewPage.vue'

const render = (props) => renderToString(createSSRApp(OverviewPage, props))

describe('the overview', () => {
  it('says that everything was erased, right after erasing', async () => {
    const page = await render({ report: null, wasCleared: true })

    expect(page).toMatch(/role="status"[^>]*>[^<]*Σβήστηκαν το report και όσα είχες γράψει/)
    expect(page).toContain('Φόρτωση report')
  })

  it('does not say so on a first visit', async () => {
    const page = await render({ report: null })

    expect(page).not.toContain('Σβήστηκαν')
  })
})
