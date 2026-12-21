import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import AppSidebar from '../../components/AppSidebar.vue'
import { SECTION } from '../../constants/sections.js'

const render = (props) => renderToString(createSSRApp(AppSidebar, props))
const labelsIn = (list) => [...list.matchAll(/<\/svg>\s*([^<]+?)\s*<\/a>/g)].map((match) => match[1])

describe('the sidebar', () => {
  it('puts the work pages first and help apart, at the bottom', async () => {
    const page = await render({ section: SECTION.OVERVIEW })
    const [work, utility] = [...page.matchAll(/<ul class="nav-list[^"]*"[^>]*>(.*?)<\/ul>/gs)].map((match) => match[1])

    expect(labelsIn(work)).toEqual(['Επισκόπηση', 'Πίνακες', 'Νέα όψη (δοκιμή)', 'Φόρτωση report'])
    expect(labelsIn(utility)).toEqual(['Ρυθμίσεις', 'Πώς δουλεύει'])
  })

  it('marks only the open page as current', async () => {
    const page = await render({ section: SECTION.HELP })

    expect(page.match(/aria-current="page"/g)).toHaveLength(1)
    expect(page).toMatch(/aria-current="page"[^>]*>.*?Πώς δουλεύει/s)
  })

  it('leads home from the tool name', async () => {
    const page = await render({ section: SECTION.TABLES })

    expect(page).toMatch(/<a href="#overview" class="brand"[^>]*>.*Campaign Checks/s)
  })

  it('names its navigation once, without the word navigation', async () => {
    const page = await render({ section: SECTION.OVERVIEW })

    expect(page.match(/<nav /g)).toHaveLength(1)
    expect(page).toContain('<nav class="nav" aria-label="Ενότητες"')
  })
})
