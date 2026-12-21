import { computed, reactive, ref, shallowRef, watchEffect } from 'vue'
import { DEFAULT_KPI } from '../constants/kpis.js'
import { SAVE } from '../constants/session.js'
import { DEFAULT_SETTINGS } from '../constants/settings.js'
import { isByDay as isReportByDay, readCampaigns } from '../model/campaigns.js'
import { kpiRowsOf, withKpiAdded, withKpiHidden, withTyped } from '../model/kpiRows.js'
import { readReport } from '../model/readReport.js'
import { orderRows } from '../model/rowOrder.js'
import { clearSession, loadSession, saveSession } from '../model/session.js'
import { isPauseLength } from '../model/settings.js'
import { buildSheets } from '../model/sheets.js'

export function useWorkspace(storage, today) {
  const report = shallowRef(null)
  const rejectedFileName = ref('')
  const activeSheetName = ref('')
  const isKept = ref(false)
  const isStorageFull = ref(false)
  const typedBySheet = reactive({})
  const settings = reactive({ ...DEFAULT_SETTINGS })

  const sheets = computed(() => (report.value === null ? [] : buildSheets(report.value.campaigns, settings)))
  const sheetNames = computed(() => sheets.value.map((sheet) => sheet.name))
  const isByDay = computed(() => report.value !== null && isReportByDay(report.value.campaigns))

  const computedSheets = computed(() =>
    sheets.value.map((sheet) => {
      const typedInSheet = typedBySheet[sheet.name] ?? {}
      const rows = sheet.rows.flatMap((row) => kpiRowsOf(row, typedInSheet[row.campaign], today))
      return { name: sheet.name, rows: orderRows(rows) }
    }),
  )

  const activeRows = computed(() => computedSheets.value.find((sheet) => sheet.name === activeSheetName.value).rows)

  function showReport({ fileName, text, loadedOn }) {
    const parsed = readReport(text)
    if (parsed === null) return false

    report.value = { fileName, text, loadedOn, period: parsed.period, campaigns: readCampaigns(parsed.rows) }
    activeSheetName.value = sheetNames.value.at(-1)
    return true
  }

  function loadReport(fileName, text) {
    const isReport = showReport({ fileName, text, loadedOn: today })
    rejectedFileName.value = isReport ? '' : fileName
  }

  function changePlan(campaign, change) {
    const typedInSheet = (typedBySheet[activeSheetName.value] ??= {})
    const defaultKpi = report.value.campaigns.find((each) => each.campaign === campaign)?.defaultKpi ?? DEFAULT_KPI
    typedInSheet[campaign] = change(typedInSheet[campaign], defaultKpi)
  }

  function setTyped({ campaign, kpi, key, value }) {
    changePlan(campaign, (typed, defaultKpi) => withTyped(typed, defaultKpi, { kpi, key, value }))
  }

  function addKpi({ campaign, kpi }) {
    changePlan(campaign, (typed, defaultKpi) => withKpiAdded(typed, defaultKpi, kpi))
  }

  function hideKpi({ campaign, kpi }) {
    changePlan(campaign, (typed, defaultKpi) => withKpiHidden(typed, defaultKpi, kpi))
  }

  function setShortestPause(days) {
    if (isPauseLength(days)) settings.shortestPauseInDays = days
  }

  function clear() {
    clearSession(storage)
    report.value = null
    rejectedFileName.value = ''
    isStorageFull.value = false
    activeSheetName.value = ''
    Object.assign(settings, DEFAULT_SETTINGS)
    for (const sheetName of Object.keys(typedBySheet)) delete typedBySheet[sheetName]
  }

  function restore() {
    const saved = loadSession(storage)
    if (saved === null || !showReport(saved)) return

    Object.assign(typedBySheet, saved.typedBySheet)
    Object.assign(settings, saved.settings)
    if (sheetNames.value.includes(saved.activeSheetName)) activeSheetName.value = saved.activeSheetName
  }

  restore()

  watchEffect(() => {
    if (report.value === null) return
    const { fileName, text, loadedOn } = report.value
    const saved = saveSession(storage, { fileName, text, loadedOn, typedBySheet, activeSheetName: activeSheetName.value, settings })
    isKept.value = saved === SAVE.KEPT
    isStorageFull.value = saved === SAVE.FULL
  })

  return {
    report,
    rejectedFileName,
    activeSheetName,
    isKept,
    isStorageFull,
    settings,
    isByDay,
    sheetNames,
    computedSheets,
    activeRows,
    loadReport,
    setTyped,
    addKpi,
    hideKpi,
    setShortestPause,
    clear,
  }
}
