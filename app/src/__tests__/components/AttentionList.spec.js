import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import AttentionList from '../../components/AttentionList.vue'
import { REASON } from '../../constants/attention.js'

const render = (attention) => renderToString(createSSRApp(AttentionList, { attention, year: '2026' }))

const attention = {
  runningCount: 3,
  counts: [
    { ...REASON.BEHIND, count: 1 },
    { ...REASON.NO_TARGET, count: 1 },
  ],
  items: [
    { campaign: 'Demo A', plan: 'Demo A', reasons: [{ ...REASON.BEHIND, kpis: ['Clicks'] }] },
    { campaign: 'Demo B', plan: 'Demo B', reasons: [{ ...REASON.NO_TARGET, kpis: ['Views'] }] },
  ],
}

describe('the needs-attention list', () => {
  it('says how many run and how many need attention, in the year shown', async () => {
    const page = await render(attention)

    expect(page).toContain('Θέλουν προσοχή στο 2026')
    expect(page).toMatch(/Τρέχουν<\/dt><dd[^>]*>3</)
    expect(page).toMatch(/Θέλουν προσοχή<\/dt><dd[^>]*>2</)
  })

  it('offers each count as a filter, none pressed at first', async () => {
    const page = await render(attention)

    expect(page).toMatch(/<button[^>]*aria-pressed="false"[^>]*>.*Πίσω από το κόστος.*1/s)
    expect(page).toMatch(/<button[^>]*aria-pressed="false"[^>]*>.*Χωρίς στόχο.*1/s)
  })

  it('lists each campaign with its reasons in words and a way to the tables', async () => {
    const page = await render(attention)

    expect(page).toContain('Demo A')
    expect(page).toMatch(/Πίσω από το κόστος(<!--[^>]*-->)?: Clicks/)
    expect(page).toMatch(/Χωρίς στόχο(<!--[^>]*-->)?: Views/)
    expect(page).toMatch(/aria-label="Δες την Demo A στους Πίνακες"/)
  })

  it('says all is well when nothing needs attention', async () => {
    const page = await render({ runningCount: 2, counts: [], items: [] })

    expect(page).toContain('Όλες οι καμπάνιες που τρέχουν είναι εντάξει.')
  })

  it('says when nothing runs', async () => {
    const page = await render({ runningCount: 0, counts: [], items: [] })

    expect(page).toContain('Καμία καμπάνια δεν τρέχει στο 2026.')
  })
})
