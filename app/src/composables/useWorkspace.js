import { computed, reactive, ref, watchEffect } from 'vue'
import { computeRow } from '../model/campaignRow.js'
import { readCampaigns } from '../model/campaigns.js'
import { readReport } from '../model/readReport.js'
import { clearSession, loadSession, saveSession } from '../model/session.js'
import { buildSheets } from '../model/sheets.js'

export function useWorkspace(storage, today) {
  const report = ref(null)
  const rejectedFileName = ref('')
  const activeSheetName = ref('')
  const isKept = ref(false)
  const typedBySheet = reactive({})

  const sheetNames = computed(() => report.value.sheets.map((sheet) => sheet.name))

  const computedSheets = computed(() =>
    report.value.sheets.map((sheet) => {
      const typedInSheet = typedBySheet[sheet.name] ?? {}
      return { name: sheet.name, rows: sheet.rows.map((row) => computeRow(row, typedInSheet[row.campaign], today)) }
    }),
  )

  const activeRows = computed(() => computedSheets.value.find((sheet) => sheet.name === activeSheetName.value).rows)

  function showReport({ fileName, text, loadedOn }) {
    const parsed = readReport(text)
    if (parsed === null) return false

    const sheets = buildSheets(readCampaigns(parsed.rows))
    report.value = { fileName, text, loadedOn, period: parsed.period, sheets }
    activeSheetName.value = sheets.at(-1).name
    return true
  }

  function loadReport(fileName, text) {
    const isReport = showReport({ fileName, text, loadedOn: today })
    rejectedFileName.value = isReport ? '' : fileName
  }

  function setTyped({ campaign, key, value }) {
    const typedInSheet = (typedBySheet[activeSheetName.value] ??= {})
    const typedForCampaign = (typedInSheet[campaign] ??= {})
    typedForCampaign[key] = value
  }

  function clear() {
    clearSession(storage)
    report.value = null
    rejectedFileName.value = ''
    activeSheetName.value = ''
    for (const sheetName of Object.keys(typedBySheet)) delete typedBySheet[sheetName]
  }

  function restore() {
    const saved = loadSession(storage)
    if (saved === null || !showReport(saved)) return

    Object.assign(typedBySheet, saved.typedBySheet)
    if (sheetNames.value.includes(saved.activeSheetName)) activeSheetName.value = saved.activeSheetName
  }

  restore()

  watchEffect(() => {
    if (report.value === null) return
    const { fileName, text, loadedOn } = report.value
    isKept.value = saveSession(storage, { fileName, text, loadedOn, typedBySheet, activeSheetName: activeSheetName.value })
  })

  return {
    report,
    rejectedFileName,
    activeSheetName,
    isKept,
    sheetNames,
    computedSheets,
    activeRows,
    loadReport,
    setTyped,
    clear,
  }
}
