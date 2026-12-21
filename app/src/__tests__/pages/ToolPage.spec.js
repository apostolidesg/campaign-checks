import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import ToolPage from '../../pages/ToolPage.vue'
import { saveSession } from '../../model/session.js'
import { dayOf } from '../../util/days.js'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from '../helpers/memoryPage.js'
import { createMemoryStorage } from '../helpers/memoryStorage.js'

const csvText = readFileSync(new URL('../fixtures/report-by-year.csv', import.meta.url), 'utf8')

function pageWith(storage, hash = '') {
  vi.stubGlobal('window', { localStorage: storage, location: { hash } })
  return renderToString(createSSRApp(ToolPage).use(createAppRouter(createMemoryHistory(), createMemoryPage())))
}

afterEach(() => vi.unstubAllGlobals())

describe('the tool page', () => {
  it('asks for a report when nothing was kept', async () => {
    const page = await pageWith(createMemoryStorage(), '#import')

    expect(page).toContain('Campaign Checks')
    expect(page).toContain('Σύρε εδώ το αρχείο .csv')
    expect(page).toContain('More options')
    expect(page).toContain('Στα Segments βάλε το Day')
    expect(page).not.toContain('Κατέβασε το Excel')
    expect(page).not.toContain('Ξεκίνα από την αρχή')
  })

  it('shows the kept report straight away, with the day it was loaded', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'report.csv',
      text: csvText,
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: {},
      activeSheetName: '2025',
    })

    const page = await pageWith(storage, '#tables')

    expect(page).toContain('Demo | Search | Brand')
    expect(page).toMatch(/<h1 class="page-title"[^>]*>Πίνακες<\/h1>/)
    expect(page).toContain('περίοδος All time')
    expect(page).toContain('Κατέβασε το Excel')
    expect(page).not.toMatch(/<aside[^>]*>.*Ξεκίνα από την αρχή.*<\/aside>/s)
    expect(page).toMatch(/aria-current="page"[^>]*>.*Πίνακες/s)
    expect(page).not.toContain('pacing-table')
    expect(page).not.toContain('Σύρε εδώ το αρχείο .csv')
  })

  it('opens on the overview, with the report it holds', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, { fileName: 'report.csv', text: csvText, loadedOn: dayOf(2026, 0, 5), typedBySheet: {}, activeSheetName: '2025' })

    const page = await pageWith(storage)

    expect(page).toMatch(/<h1 class="page-title"[^>]*>Επισκόπηση<\/h1>/)
    expect(page).toMatch(/aria-current="page"[^>]*>.*Επισκόπηση/s)
    expect(page).toContain('report.csv')
    expect(page).toContain('Θέλουν προσοχή στο')
    expect(page).not.toContain('Total Target')
  })

  it('offers a way past the menu, straight to the page', async () => {
    const page = await pageWith(createMemoryStorage())

    expect(page).toMatch(/^<div class="app-shell"[^>]*><a href="#main" class="skip-link"[^>]*>Μετάβαση στο περιεχόμενο<\/a>/)
    expect(page).toMatch(/<main id="main" class="page" tabindex="-1"/)
  })

  it('ends with the footer of the site, under the page', async () => {
    const page = await pageWith(createMemoryStorage())

    expect(page).toMatch(/<\/main><footer class="site-footer tool-footer"[\s\S]*Στοιχεία και απόρρητο[\s\S]*<\/footer><\/div>$/)
  })

  it('sends to the import page from an empty overview', async () => {
    const page = await pageWith(createMemoryStorage())

    expect(page).toMatch(/<h1 class="page-title"[^>]*>Επισκόπηση<\/h1>/)
    expect(page).toContain('Δεν έχει φορτωθεί report ακόμα')
    expect(page).toMatch(/href="#import"[^>]*>\s*Φόρτωση report/)
  })

  it('shows the trial view on its own page', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, { fileName: 'report.csv', text: csvText, loadedOn: dayOf(2026, 0, 5), typedBySheet: {}, activeSheetName: '2025' })

    const page = await pageWith(storage, '#trial')

    expect(page).toMatch(/<h1 class="page-title"[^>]*>Νέα όψη \(δοκιμή\)<\/h1>/)
    expect(page).toContain('pacing-table')
    expect(page).toContain('Demo | Search | Brand')
  })

  it('shows the file, what is kept and the current data on the import page', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'report.csv',
      text: csvText,
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: {},
      activeSheetName: '2025',
    })

    const page = await pageWith(storage, '#import')

    expect(page).toContain('Σύρε εδώ το αρχείο .csv')
    expect(page).toContain('κρατιούνται σε αυτόν τον browser')
    expect(page).toContain('Οι πρώτες γραμμές του αρχείου')
    expect(page).toContain('Τρέχοντα δεδομένα')
    expect(page).toContain('5 Ιανουαρίου 2026')
    expect(page).not.toContain('Παύση είναι από')
  })

  it('lists settings with help, apart from the work pages', async () => {
    const page = await pageWith(createMemoryStorage(), '#settings')

    expect(page).toMatch(/<h1 class="page-title"[^>]*>Ρυθμίσεις<\/h1>/)
    expect(page).toMatch(/nav-list--utility[^>]*>.*Ρυθμίσεις.*Πώς δουλεύει.*<\/ul>/s)
  })

  it('explains the rules on the help page', async () => {
    const page = await pageWith(createMemoryStorage(), '#help')

    expect(page).toContain('Πορτοκαλί κελί')
    expect(page).toContain('Από 7 μέρες στη σειρά χωρίς κίνηση')
  })

  it('groups the columns and names once what is the same on every row', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'report.csv',
      text: csvText,
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: {},
      activeSheetName: '2025',
    })

    const page = await pageWith(storage, '#tables')

    for (const group of ['Καμπάνια', 'Χρόνος', 'Στόχος', 'Κόστος', 'Έλεγχοι']) {
      expect(page).toMatch(new RegExp(`<th[^>]*scope="colgroup"[^>]*>\\s*${group}\\s*</th>`))
    }
    expect(page).toMatch(/<dt class="shared-fact-name"[^>]*>Platform<\/dt><dd class="shared-fact-value"[^>]*>Google<\/dd>/)
    expect(page).not.toMatch(/scope="col"[^>]*>\s*Platform\s*</)
    expect(page).toMatch(/scope="col"[^>]*>\s*Plan\s*</)
  })

  it('draws the checks and shows a negative budget in red', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'report.csv',
      text: csvText,
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: { 2025: { 'Demo | Search | Brand': { totalCost: 100, totalTarget: 1000 } } },
      activeSheetName: '2025',
    })

    const page = await pageWith(storage, '#tables')

    expect(page).toMatch(/class="[^"]*cell--(passed|failed)[^"]*"[^>]*><span class="check"[^>]*><svg class="check-mark"[^>]*aria-hidden="true"/)
    expect(page).toMatch(/class="[^"]*cell--negative[^"]*"[^>]*><!--\[-->-[\d.]+,\d{2}\s€/)
  })

  it('shows what was typed before the refresh, in the tab it was typed in', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'report.csv',
      text: csvText,
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: { 2025: { 'Demo | Search | Brand': { totalCost: 4000, kpi: 'Impressions' } } },
      activeSheetName: '2025',
    })

    const page = await pageWith(storage, '#tables')

    expect(page).toContain('value="4.000,00\u00a0€"')
    expect(page).toMatch(/<span class="kpi-name"[^>]*>Impressions<\/span>/)
    expect(page).toContain('61.000')
  })

  it('lets the pause length be set when the report is by day, and shows the one that was kept', async () => {
    const storage = createMemoryStorage()
    saveSession(storage, {
      fileName: 'by-day.csv',
      text: 'Campaign report\nCustom\nDay,Campaign,Status,Impr.,Clicks,Cost\n2026-01-01,Demo,Eligible,100,10,1.00\n',
      loadedOn: dayOf(2026, 0, 5),
      typedBySheet: {},
      activeSheetName: '2026',
      settings: { shortestPauseInDays: 10 },
    })

    const page = await pageWith(storage, '#settings')

    expect(page).toContain('Παύση είναι από')
    expect(page).toMatch(/<input class="number-input"[^>]*value="10"[^>]*aria-label="Από πόσες μέρες στη σειρά χωρίς κίνηση είναι παύση"/)
    expect(await pageWith(storage, '#help')).toContain('Από 10 μέρες στη σειρά χωρίς κίνηση')
  })
})
