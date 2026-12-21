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

  it('shows the facts of the report beside the work, with where it is kept', async () => {
    const report = { fileName: 'report.csv', period: 'All time', loadedOn: 0, campaigns: [] }
    const page = await render({ report, sheetNames: ['All years', '2026'] })

    expect(page).toMatch(/<div class="overview-main"[^>]*>.*<\/div><aside class="overview-aside"[^>]*>.*Τρέχοντα δεδομένα/s)
    expect(page).toContain('Μένουν μόνο σε αυτόν τον browser.')
  })

  it('does not say so on a first visit', async () => {
    const page = await render({ report: null })

    expect(page).not.toContain('Σβήστηκαν')
  })
})
