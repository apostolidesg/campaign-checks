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

describe('KPI rows', () => {
  const kpisOf = (workspace, campaign) =>
    workspace.activeRows.value.filter((row) => row.plan === campaign).map((row) => row.kpi)

  it('adds a row for another KPI and hides it again, also after a refresh', async () => {
    const storage = createMemoryStorage()
    const workspace = await workspaceWithReport(storage)
    workspace.activeSheetName.value = '2025'

    workspace.addKpi({ campaign: BRAND, kpi: 'Views' })
    await nextTick()
    expect(kpisOf(workspace, BRAND)).toEqual(['Clicks', 'Views'])
    expect(kpisOf(useWorkspace(storage, monday), BRAND)).toEqual(['Clicks', 'Views'])

    workspace.hideKpi({ campaign: BRAND, kpi: 'Clicks' })
    await nextTick()
    expect(kpisOf(workspace, BRAND)).toEqual(['Views'])
  })

  it('keeps a target for each KPI row and the one cost on all of them', async () => {
    const workspace = await workspaceWithReport(createMemoryStorage())
    workspace.activeSheetName.value = '2025'
    workspace.addKpi({ campaign: BRAND, kpi: 'Views' })
    workspace.setTyped({ campaign: BRAND, kpi: 'Views', key: 'totalTarget', value: 900 })
    workspace.setTyped({ campaign: BRAND, kpi: 'Clicks', key: 'totalCost', value: 4000 })
    await nextTick()

    const rows = workspace.activeRows.value.filter((row) => row.plan === BRAND)
    expect(rows.map((row) => [row.kpi, row.totalTarget, row.totalCost])).toEqual([
      ['Clicks', null, 4000],
      ['Views', 900, 4000],
    ])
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

describe('the pause setting', () => {
  const LAST_DAY = 20
  const isQuiet = (dayOfMonth) => dayOfMonth >= 6 && dayOfMonth <= 13
  const byDayText = [
    'Campaign report',
    '"January 1, 2026 - January 20, 2026"',
    'Day,Campaign,Status,Campaign type,Impr.,Clicks,Cost',
    ...Array.from({ length: LAST_DAY }, (_, offset) => {
      const dayOfMonth = offset + 1
      const numbers = isQuiet(dayOfMonth) ? '0,0,0.00' : '100,10,1.00'
      return `2026-01-${String(dayOfMonth).padStart(2, '0')},Demo,Eligible,Search,${numbers}`
    }),
  ].join('\n')
  const totalDaysOf = (workspace) => workspace.activeRows.value.find((row) => row.plan === 'Demo').totalDays

  async function workspaceByDay(storage) {
    const workspace = useWorkspace(storage, monday)
    workspace.loadReport('by-day.csv', byDayText)
    await nextTick()
    return workspace
  }

  it('starts at seven days, and is for a report by day only', async () => {
    const byDay = await workspaceByDay(createMemoryStorage())
    const byYear = await workspaceWithReport(createMemoryStorage())

    expect(byDay.settings.shortestPauseInDays).toBe(7)
    expect(byDay.isByDay.value).toBe(true)
    expect(byYear.isByDay.value).toBe(false)
    expect(useWorkspace(createMemoryStorage(), monday).isByDay.value).toBe(false)
  })

  it('changes the days of the campaigns at once', async () => {
    const workspace = await workspaceByDay(createMemoryStorage())
    expect(totalDaysOf(workspace)).toBe(357)

    workspace.setShortestPause(10)
    expect(totalDaysOf(workspace)).toBe(365)

    workspace.setShortestPause(8)
    expect(totalDaysOf(workspace)).toBe(357)
  })

  it('keeps the number it had when the new one makes no sense', async () => {
    const workspace = await workspaceByDay(createMemoryStorage())
    workspace.setShortestPause(10)

    for (const wrong of [0, 2.5, null, Number.NaN]) workspace.setShortestPause(wrong)

    expect(workspace.settings.shortestPauseInDays).toBe(10)
  })

  it('stays after a refresh', async () => {
    const storage = createMemoryStorage()
    const before = await workspaceByDay(storage)
    before.setShortestPause(10)
    await nextTick()

    const after = useWorkspace(storage, monday)

    expect(after.settings.shortestPauseInDays).toBe(10)
    expect(totalDaysOf(after)).toBe(365)
  })

  it('goes back to seven when everything is cleared', async () => {
    const workspace = await workspaceByDay(createMemoryStorage())
    workspace.setShortestPause(10)

    workspace.clear()

    expect(workspace.settings.shortestPauseInDays).toBe(7)
  })
})

describe('a browser that keeps nothing', () => {
  it('still shows the report, and says nothing is kept', async () => {
    const workspace = await workspaceWithReport(null)

    expect(workspace.sheetNames.value).toEqual(TABS)
    expect(workspace.isKept.value).toBe(false)
    expect(workspace.isStorageFull.value).toBe(false)
  })
})

describe('a browser whose storage is full', () => {
  it('still shows the report, says it is full, and forgets that on erase', async () => {
    const fullStorage = {
      ...createMemoryStorage(),
      setItem() {
        throw new DOMException('full', 'QuotaExceededError')
      },
    }
    const workspace = await workspaceWithReport(fullStorage)

    expect(workspace.sheetNames.value).toEqual(TABS)
    expect(workspace.isKept.value).toBe(false)
    expect(workspace.isStorageFull.value).toBe(true)

    workspace.clear()
    expect(workspace.isStorageFull.value).toBe(false)
  })
})
