import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from '../App.vue'
import { saveSession } from '../model/session.js'
import { dayOf } from '../util/days.js'
import { createMemoryStorage } from './helpers/memoryStorage.js'

const csvText = readFileSync(new URL('./fixtures/report-by-year.csv', import.meta.url), 'utf8')

function pageWith(storage) {
  vi.stubGlobal('window', { localStorage: storage })
  return renderToString(createSSRApp(App))
}

afterEach(() => vi.unstubAllGlobals())

describe('the page', () => {
  it('asks for a report when nothing was kept', async () => {
    const page = await pageWith(createMemoryStorage())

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

    const page = await pageWith(storage)

    expect(page).toContain('Demo | Search | Brand')
    expect(page).toContain('report.csv · φορτώθηκε 5 Ιανουαρίου 2026 · περίοδος All time')
    expect(page).toContain('Κατέβασε το Excel')
    expect(page).toContain('κρατιούνται σε αυτόν τον browser')
    expect(page).toContain('Από 7 μέρες στη σειρά χωρίς κίνηση')
    expect(page).toMatch(/<header[^>]*>.*>\s*Ξεκίνα από την αρχή\s*<\/button>.*<\/header>/s)
    expect(page).not.toContain('Καθάρισέ τα')
    expect(page).not.toContain('Παύση είναι από')
    expect(page).not.toContain('Σύρε εδώ το αρχείο .csv')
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

    const page = await pageWith(storage)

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

    const page = await pageWith(storage)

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

    const page = await pageWith(storage)

    expect(page).toContain('value="4.000,00\u00a0€"')
    expect(page).toContain('<select class="kpi-select" value="Impressions" aria-label="KPI, Demo | Search | Brand"')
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

    const page = await pageWith(storage)

    expect(page).toContain('Παύση είναι από')
    expect(page).toMatch(/<input class="number-input"[^>]*value="10"[^>]*aria-label="Από πόσες μέρες στη σειρά χωρίς κίνηση είναι παύση"/)
    expect(page).toContain('Από 10 μέρες στη σειρά χωρίς κίνηση')
  })
})
