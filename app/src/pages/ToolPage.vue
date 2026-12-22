<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import ActionButton from '../components/ActionButton.vue'
import AppSidebar from '../components/AppSidebar.vue'
import CampaignTable from '../components/CampaignTable.vue'
import FileButton from '../components/FileButton.vue'
import HelpPage from '../components/HelpPage.vue'
import ImportPage from '../components/ImportPage.vue'
import LanguagePills from '../components/LanguagePills.vue'
import OverviewPage from '../components/OverviewPage.vue'
import PageHeader from '../components/PageHeader.vue'
import PageMessages from '../components/PageMessages.vue'
import SettingsPage from '../components/SettingsPage.vue'
import PacingTable from '../components/PacingTable.vue'
import SheetTabs from '../components/SheetTabs.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SkipLink from '../components/SkipLink.vue'
import { useDocumentTitle } from '../composables/useDocumentTitle.js'
import { useTexts } from '../composables/useTexts.js'
import { provideToolTexts } from '../composables/useToolTexts.js'
import { useSection } from '../composables/useSection.js'
import { useWorkspace } from '../composables/useWorkspace.js'
import { attentionOf } from '../model/attention.js'
import { loadedText, problemOf, rejectionText } from '../model/loadMessages.js'
import { SECTION, SHEET_SECTIONS } from '../constants/sections.js'
import { META_SEPARATOR } from '../constants/sheet.js'
import { PANEL_ID } from '../constants/tabs.js'
import { XLSX_MIME_TYPE } from '../constants/xlsx.js'
import { buildWorkbook, exportFileName } from '../model/workbook.js'
import { browserStorage } from '../util/browserStorage.js'
import { todayAsDay } from '../util/days.js'
import { downloadFile } from '../util/download.js'
import { fillText } from '../util/fillText.js'
import { formatLongDate } from '../util/format.js'
import { sheetTabId } from '../util/sheetTabId.js'
import { writeXlsx } from '../util/xlsx.js'

const today = todayAsDay()
const { language, texts } = useTexts()
provideToolTexts(language)
const t = computed(() => texts.value.tool)
const isDraggingOver = ref(false)
const wasCleared = ref(false)
const loadProblem = ref(null)
const lastLoad = ref(null)

const {
  report,
  rejectedFileName,
  activeSheetName,
  isKept,
  isStorageFull,
  settings,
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

const { section, go } = useSection(SECTION.OVERVIEW)
const shownSection = computed(() =>
  SHEET_SECTIONS.includes(section.value) && report.value === null ? SECTION.OVERVIEW : section.value,
)
const pageName = computed(() => t.value.nav[shownSection.value] ?? '')
const mainElement = ref(null)

useDocumentTitle(pageName)

watch(shownSection, async () => {
  await nextTick()
  mainElement.value?.querySelector('h1')?.focus()
})

const overviewSheet = computed(() => computedSheets.value.at(-1) ?? null)
const attention = computed(() => (overviewSheet.value === null ? null : attentionOf(overviewSheet.value.rows)))
const todayText = computed(() => fillText(t.value.sheets.today, { date: formatLongDate(today, language.value) }))
const overviewMeta = computed(() => (report.value === null ? '' : todayText.value))

function openTables(sheetName) {
  activeSheetName.value = sheetName
  go(SECTION.TABLES)
}

const activeTabId = computed(() => sheetTabId(PANEL_ID, sheetNames.value.indexOf(activeSheetName.value)))

const reportMeta = computed(() =>
  [report.value.fileName, fillText(t.value.sheets.period, { period: report.value.period }), todayText.value].join(META_SEPARATOR),
)

const rejection = computed(() =>
  rejectedFileName.value === '' ? '' : rejectionText(loadProblem.value, rejectedFileName.value, report.value !== null, t.value.load),
)
const loadedMessage = computed(() => (lastLoad.value === null ? '' : loadedText(lastLoad.value, t.value.load)))

async function loadFile(file) {
  const isReplace = report.value !== null
  const text = await file.text()
  loadReport(file.name, text)
  if (rejectedFileName.value !== '') {
    loadProblem.value = problemOf(file.name, text)
    return
  }
  wasCleared.value = false
  lastLoad.value = { fileName: file.name, period: report.value.period, isReplace }
  go(SECTION.OVERVIEW)
}

function startOver() {
  clear()
  lastLoad.value = null
  wasCleared.value = true
  go(SECTION.OVERVIEW)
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
    <SkipLink />

    <AppSidebar :section="shownSection" @go="go">
      <LanguagePills class="tool-languages" />
    </AppSidebar>

    <main id="main" ref="mainElement" class="page" tabindex="-1">
      <PageMessages
        :rejection="rejection"
        :loaded="loadedMessage"
        :is-storage-full="isStorageFull"
        @dismiss="lastLoad = null"
      />

      <OverviewPage
        v-if="shownSection === SECTION.OVERVIEW"
        :report="report"
        :sheet-names="sheetNames"
        :was-cleared="wasCleared"
        :attention="attention"
        :year="overviewSheet?.name ?? ''"
        :meta="overviewMeta"
        @go="go"
        @open-tables="openTables"
      />

      <ImportPage
        v-else-if="shownSection === SECTION.IMPORT"
        :report="report"
        :sheet-names="sheetNames"
        :is-dragging-over="isDraggingOver"
        :is-kept="isKept"
        :is-storage-full="isStorageFull"
        @file="loadFile"
        @show-campaigns="go(SECTION.TABLES)"
      />

      <SettingsPage
        v-else-if="shownSection === SECTION.SETTINGS"
        :report="report"
        :is-kept="isKept"
        :is-storage-full="isStorageFull"
        :pause-days="settings.shortestPauseInDays"
        @pause="setShortestPause"
        @clear="startOver"
        @download="downloadExcel"
      />

      <HelpPage v-else-if="shownSection === SECTION.HELP" :pause-days="settings.shortestPauseInDays" />

      <template v-else>
        <PageHeader :title="pageName" :description="t.sheets[shownSection]" :meta="reportMeta">
          <template #actions>
            <FileButton :label="t.sheets.otherReport" @file="loadFile" />
            <ActionButton :label="t.sheets.download" is-primary @click="downloadExcel" />
          </template>
        </PageHeader>


        <SheetTabs v-model="activeSheetName" :names="sheetNames" :panel-id="PANEL_ID" />

        <div class="sheet">
          <PacingTable
            v-if="shownSection === SECTION.TRIAL"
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
          <template v-if="shownSection === SECTION.TABLES">
            <span class="note-swatch" aria-hidden="true"></span>
            {{ t.sheets.orangeNote }}
          </template>
          <a :href="`#${SECTION.HELP}`" class="note-link" @click.prevent="go(SECTION.HELP)">{{ t.sheets.helpLink }}</a>
        </p>
      </template>
    </main>

    <SiteFooter class="tool-footer" />
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  min-height: 100dvh;
}

.app-shell > :deep(.sidebar) {
  grid-row: span 2;
}

.tool-footer {
  --site-pad: 32px;

  grid-column: 2;
}

.page {
  min-width: 0;
  outline: none;
  padding: 32px 32px 72px;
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
    grid-template-rows: auto 1fr auto;
  }

  .app-shell > :deep(.sidebar) {
    grid-row: auto;
  }

  .tool-footer {
    grid-column: 1;
  }
}

@media (max-width: 640px) {
  .page {
    padding: 24px 16px 48px;
  }

  .tool-footer {
    --site-pad: 16px;
  }
}
</style>
