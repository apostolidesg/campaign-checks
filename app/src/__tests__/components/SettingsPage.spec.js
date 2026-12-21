import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import SettingsPage from '../../components/SettingsPage.vue'

const report = { fileName: 'report.csv', period: 'All time', campaigns: [] }
const render = (props) => renderToString(createSSRApp(SettingsPage, { pauseDays: 7, ...props }))

describe('the settings page', () => {
  it('holds the pause length and says where the data is kept', async () => {
    const page = await render({ report, isKept: true })

    expect(page).toMatch(/<h1 class="page-title"[^>]*>Ρυθμίσεις<\/h1>/)
    expect(page).toContain('Παύση είναι από')
    expect(page).toContain('μόνο σε αυτόν τον browser')
  })

  it('keeps erasing apart, in its own area at the end', async () => {
    const page = await render({ report, isKept: true })

    expect(page).toMatch(/Παύση είναι από.*<section class="card danger-zone"[^>]*>.*Διαγραφή δεδομένων/s)
    expect(page).toMatch(/<button[^>]*>\s*Ξεκίνα από την αρχή\s*<\/button>/)
  })

  it('asks in a dialog that names what goes and that it cannot be undone', async () => {
    const page = await render({ report, isKept: true })

    expect(page).toMatch(/<dialog[^>]*aria-labelledby="erase-title"/)
    expect(page).toContain('Να σβηστούν όλα τα δεδομένα αυτού του browser;')
    expect(page).toContain('report.csv')
    expect(page).toContain('Δεν αναιρείται')
    expect(page).toContain('Κατέβασε πρώτα το Excel')
    expect(page).toMatch(/<button[^>]*autofocus[^>]*>\s*Κράτα τα δεδομένα\s*<\/button>/)
    expect(page).toMatch(/<button[^>]*action-button--danger[^>]*>\s*Σβήσε τα όλα\s*<\/button>/)
  })

  it('has nothing to erase without a report', async () => {
    const page = await render({ report: null })

    expect(page).toContain('Δεν υπάρχει τίποτα για σβήσιμο')
    expect(page).not.toContain('<dialog')
  })

  it('says the storage is full rather than refused', async () => {
    const page = await render({ report, isKept: false, isStorageFull: true })

    expect(page).toContain('Η μνήμη του browser γέμισε')
    expect(page).not.toContain('δεν αφήνει')
  })

  it('warns when this browser keeps nothing', async () => {
    const page = await render({ report, isKept: false })

    expect(page).toContain('Αυτός ο browser δεν αφήνει τη σελίδα να κρατήσει τίποτα')
  })
})
