import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { useWorkspace } from '../../composables/useWorkspace.js'
import { saveSession } from '../../model/session.js'
import { dayOf } from '../../util/days.js'
import { createMemoryStorage } from '../helpers/memoryStorage.js'

const csvText = readFileSync(new URL('../fixtures/report-by-year.csv', import.meta.url), 'utf8')
const BRAND = 'Demo | Search | Brand'
const TABS = ['All years', '2024', '2025', '2026']
const monday = dayOf(2026, 11, 21)
const nextMonday = dayOf(2026, 11, 28)

const totalCostOf = (workspace, campaign) => workspace.activeRows.value.find((row) => row.plan === campaign).totalCost

async function workspaceWithReport(storage) {
  const workspace = useWorkspace(storage, monday)
  workspace.loadReport('report.csv', csvText)
  await nextTick()
  return workspace
}

async function typeTotalCost(workspace, sheetName, value) {
  workspace.activeSheetName.value = sheetName
  workspace.setTyped({ campaign: BRAND, key: 'totalCost', value })
  await nextTick()
}

describe('opening the page for the first time', () => {
  it('has no report', () => {
    expect(useWorkspace(createMemoryStorage(), monday).report.value).toBeNull()
  })
})

describe('loading a report', () => {
  it('shows its tabs, opens the last one and keeps it in the browser', async () => {
    const workspace = await workspaceWithReport(createMemoryStorage())

    expect(workspace.sheetNames.value).toEqual(TABS)
    expect(workspace.computedSheets.value.map((sheet) => sheet.name)).toEqual(TABS)
    expect(workspace.activeSheetName.value).toBe('2026')
    expect(workspace.report.value.loadedOn).toBe(monday)
    expect(workspace.rejectedFileName.value).toBe('')
    expect(workspace.isKept.value).toBe(true)
  })

  it('keeps the previous report when a file is not a campaign report', async () => {
    const workspace = await workspaceWithReport(createMemoryStorage())

    workspace.loadReport('notes.csv', 'hello')
    expect(workspace.rejectedFileName.value).toBe('notes.csv')
    expect(workspace.report.value.fileName).toBe('report.csv')

    workspace.loadReport('again.csv', csvText)
    expect(workspace.rejectedFileName.value).toBe('')
    expect(workspace.report.value.fileName).toBe('again.csv')
  })
})

describe('what was typed', () => {
  it('stays in its own tab', async () => {
    const workspace = await workspaceWithReport(createMemoryStorage())
    await typeTotalCost(workspace, '2025', 4000)

    expect(totalCostOf(workspace, BRAND)).toBe(4000)
    workspace.activeSheetName.value = '2026'
    expect(totalCostOf(workspace, BRAND)).toBeNull()
  })

  it('stays when another report is loaded', async () => {
    const workspace = await workspaceWithReport(createMemoryStorage())
    await typeTotalCost(workspace, '2025', 4000)

    workspace.loadReport('newer.csv', csvText)
    workspace.activeSheetName.value = '2025'
    expect(totalCostOf(workspace, BRAND)).toBe(4000)
  })
})

describe('after a refresh', () => {
  it('shows the same report, the same tab and what was typed', async () => {
    const storage = createMemoryStorage()
    const before = await workspaceWithReport(storage)
    await typeTotalCost(before, '2025', 4000)

    const after = useWorkspace(storage, monday)

    expect(after.report.value.fileName).toBe('report.csv')
    expect(after.sheetNames.value).toEqual(TABS)
    expect(after.activeSheetName.value).toBe('2025')
    expect(totalCostOf(after, BRAND)).toBe(4000)
    expect(after.isKept.value).toBe(true)
  })

  it('still knows the day the report was loaded, a week later too', async () => {
    const storage = createMemoryStorage()
    await workspaceWithReport(storage)

    const aWeekLater = useWorkspace(storage, nextMonday)
    await nextTick()
    const andOnceMore = useWorkspace(storage, nextMonday)

    expect(aWeekLater.report.value.loadedOn).toBe(monday)
    expect(andOnceMore.report.value.loadedOn).toBe(monday)
  })

  it('opens the last tab when the one it remembers is gone', () => {
    const storage = createMemoryStorage()
    saveSession(storage, { fileName: 'report.csv', text: csvText, loadedOn: monday, typedBySheet: {}, activeSheetName: '1999' })

    expect(useWorkspace(storage, monday).activeSheetName.value).toBe('2026')
  })

  it('starts empty when what was kept is not a report any more', () => {
    const storage = createMemoryStorage()
    saveSession(storage, { fileName: 'report.csv', text: 'hello', loadedOn: monday, typedBySheet: {}, activeSheetName: '2026' })

    expect(useWorkspace(storage, monday).report.value).toBeNull()
  })
})

describe('clearing', () => {
  it('forgets the report and what was typed, now and after a refresh', async () => {
    const storage = createMemoryStorage()
    const workspace = await workspaceWithReport(storage)
    await typeTotalCost(workspace, '2025', 4000)

    workspace.clear()
    await nextTick()

    expect(workspace.report.value).toBeNull()
    expect(storage.keys()).toEqual([])
    expect(useWorkspace(storage, monday).report.value).toBeNull()

    workspace.loadReport('report.csv', csvText)
    workspace.activeSheetName.value = '2025'
    expect(totalCostOf(workspace, BRAND)).toBeNull()
  })
})

describe('a browser that keeps nothing', () => {
  it('still shows the report, and says nothing is kept', async () => {
    const workspace = await workspaceWithReport(null)

    expect(workspace.sheetNames.value).toEqual(TABS)
    expect(workspace.isKept.value).toBe(false)
  })
})
