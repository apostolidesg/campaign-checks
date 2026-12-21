<script setup>
import { computed, ref } from 'vue'
import ActionButton from './components/ActionButton.vue'
import AppSidebar from './components/AppSidebar.vue'
import CampaignTable from './components/CampaignTable.vue'
import FileButton from './components/FileButton.vue'
import HelpPage from './components/HelpPage.vue'
import ImportPage from './components/ImportPage.vue'
import PacingTable from './components/PacingTable.vue'
import SheetTabs from './components/SheetTabs.vue'
import ViewSwitch from './components/ViewSwitch.vue'
import { useSection } from './composables/useSection.js'
import { useWorkspace } from './composables/useWorkspace.js'
import { SECTION } from './constants/sections.js'
import { META_SEPARATOR } from './constants/sheet.js'
import { PANEL_ID } from './constants/tabs.js'
import { VIEW } from './constants/views.js'
import { XLSX_MIME_TYPE } from './constants/xlsx.js'
import { buildWorkbook, exportFileName } from './model/workbook.js'
import { browserStorage } from './util/browserStorage.js'
import { todayAsDay } from './util/days.js'
import { downloadFile } from './util/download.js'
import { formatLongDate } from './util/format.js'
import { sheetTabId } from './util/sheetTabId.js'
import { writeXlsx } from './util/xlsx.js'

const today = todayAsDay()
const isDraggingOver = ref(false)
const activeView = ref(VIEW.TABLE)

const {
  report,
  rejectedFileName,
  activeSheetName,
  isKept,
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
} = useWorkspace(browserStorage(), today)

const { section, go } = useSection(report.value === null ? SECTION.IMPORT : SECTION.CAMPAIGNS)
const shownSection = computed(() =>
  section.value === SECTION.CAMPAIGNS && report.value === null ? SECTION.IMPORT : section.value,
)

const activeTabId = computed(() => sheetTabId(PANEL_ID, sheetNames.value.indexOf(activeSheetName.value)))

const reportMeta = computed(() =>
  [`περίοδος ${report.value.period}`, `σήμερα ${formatLongDate(today)}`].join(META_SEPARATOR),
)

async function loadFile(file) {
  loadReport(file.name, await file.text())
  if (rejectedFileName.value === '') go(SECTION.CAMPAIGNS)
}

function startOver() {
  clear()
  go(SECTION.IMPORT)
}

function loadDroppedFile(event) {
  isDraggingOver.value = false
  const [file] = event.dataTransfer.files
  if (file) loadFile(file)
}

function stopDraggingIfLeft(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) isDraggingOver.value = false
}

function downloadExcel() {
  const workbook = buildWorkbook(computedSheets.value, activeSheetName.value)
  downloadFile(writeXlsx(workbook), exportFileName(today), XLSX_MIME_TYPE)
}
</script>

<template>
  <div
    class="app-shell"
    @dragover.prevent="isDraggingOver = true"
    @dragleave="stopDraggingIfLeft"
    @drop.prevent="loadDroppedFile"
  >
    <AppSidebar :section="shownSection" :has-report="report !== null" @go="go" @clear="startOver" />

    <main class="page">
      <ImportPage
        v-if="shownSection === SECTION.IMPORT"
        :report="report"
        :sheet-names="sheetNames"
        :rejected-file-name="rejectedFileName"
        :is-dragging-over="isDraggingOver"
        :is-kept="isKept"
        :is-by-day="isByDay"
        :pause-days="settings.shortestPauseInDays"
        @file="loadFile"
        @pause="setShortestPause"
        @show-campaigns="go(SECTION.CAMPAIGNS)"
      />

      <HelpPage v-else-if="shownSection === SECTION.HELP" :pause-days="settings.shortestPauseInDays" />

      <template v-else>
        <header class="page-head">
          <div>
            <h1 class="page-title">Καμπάνιες</h1>
            <p class="report-meta">{{ reportMeta }}</p>
          </div>
          <div class="page-actions">
            <FileButton label="Φόρτωσε άλλο report" @file="loadFile" />
            <ActionButton label="Κατέβασε το Excel" is-primary @click="downloadExcel" />
          </div>
        </header>

        <p v-if="rejectedFileName" class="load-error" role="alert">
          Το «{{ rejectedFileName }}» δεν είναι Campaign report, οπότε έμεινε το προηγούμενο. Χρειάζεται ο πίνακας των
          Campaigns σε .csv, με στήλες Campaign και Clicks.
        </p>

        <div class="sheet-bar">
          <SheetTabs v-model="activeSheetName" :names="sheetNames" :panel-id="PANEL_ID" />
          <ViewSwitch v-model="activeView" />
        </div>

        <div class="sheet">
          <PacingTable
            v-if="activeView === VIEW.PACING"
            :key="`pacing-${activeSheetName}`"
            :rows="activeRows"
            :panel-id="PANEL_ID"
            :labelled-by="activeTabId"
            @typed="setTyped"
            @add-kpi="addKpi"
            @hide-kpi="hideKpi"
          />
          <CampaignTable
            v-else
            :key="activeSheetName"
            :rows="activeRows"
            :panel-id="PANEL_ID"
            :labelled-by="activeTabId"
            @typed="setTyped"
            @add-kpi="addKpi"
            @hide-kpi="hideKpi"
          />
        </div>

        <p class="note">
          <template v-if="activeView === VIEW.TABLE">
            <span class="note-swatch" aria-hidden="true"></span>
            Πορτοκαλί κελί: το ποσοστό είναι κάτω από το μισό ή πάνω από το διπλάσιο του Days %.
          </template>
          <a :href="`#${SECTION.HELP}`" class="note-link" @click.prevent="go(SECTION.HELP)">Πώς δουλεύει</a>
        </p>
      </template>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  min-height: 100dvh;
}

.page {
  min-width: 0;
  padding: 32px 32px 72px;
}

.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 24px;
}

.page-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.report-meta {
  margin-top: 6px;
  color: var(--ink-soft);
}

.load-error {
  max-width: 720px;
  margin-bottom: 20px;
  color: var(--wrong);
  font-weight: 500;
}

.sheet-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.sheet {
  margin-top: 12px;
}

.note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  margin-top: 16px;
  color: var(--ink-soft);
  font-size: 15px;
}

.note-link {
  color: var(--accent);
  font-weight: 600;
  text-underline-offset: 3px;
}

.note-swatch {
  display: inline-block;
  position: relative;
  width: 14px;
  height: 14px;
  margin-right: -10px;
  overflow: hidden;
  border: 1px solid var(--mark-edge);
  border-radius: 4px;
  background: var(--mark);
}

.note-swatch::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 6px;
  height: 6px;
  background: var(--ink-soft);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
}

@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .page {
    padding: 24px 16px 48px;
  }
}
</style>
