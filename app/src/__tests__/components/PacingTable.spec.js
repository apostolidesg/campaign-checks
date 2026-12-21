import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import PacingTable from '../../components/PacingTable.vue'
import { kpiRowsOf } from '../../model/kpiRows.js'
import { dayOf } from '../../util/days.js'

const today = dayOf(2026, 11, 21)
const campaign = {
  campaign: 'Demo | Display',
  status: 'Eligible',
  defaultKpi: 'Impressions',
  start: dayOf(2026, 0, 1),
  end: dayOf(2026, 11, 31),
  pauses: [],
  costUtd: 1200,
  reachedByKpi: { Clicks: 120, Impressions: 40000, Views: 0 },
}

const render = (rows) =>
  renderToString(createSSRApp(PacingTable, { rows, panelId: 'panel', labelledBy: 'tab' }))

describe('the new view', () => {
  it('shows a campaign with its budget and a row for each KPI under it', async () => {
    const rows = kpiRowsOf(campaign, { totalCost: 1000, kpis: ['Impressions', 'Clicks'], targetByKpi: { Impressions: 30000 } }, today)
    const page = await render(rows)

    expect(page).toMatch(/aria-expanded="true"[^>]*aria-controls="panel-campaign-0-kpi-0 panel-campaign-0-kpi-1"/)
    expect(page).toContain('Budget · 2 KPI')
    expect(page).toMatch(/<span class="kpi-label"[^>]*>Impressions<\/span>/)
    expect(page).toMatch(/<span class="kpi-label"[^>]*>Clicks<\/span>/)
    expect(page).toContain('Πέρασε το budget')
    expect(page).toContain('Μπροστά από το κόστος')
    expect(page).toContain('+ KPI')
  })

  it('asks for the totals with a hint while they are empty', async () => {
    const page = await render(kpiRowsOf(campaign, undefined, today))

    expect(page).toContain('placeholder="γράψε budget"')
    expect(page).toContain('placeholder="στόχος σε impressions"')
  })
})
