<script setup>
import { computed, ref } from 'vue'
import ActionButton from './components/ActionButton.vue'
import CampaignTable from './components/CampaignTable.vue'
import FileButton from './components/FileButton.vue'
import PacingTable from './components/PacingTable.vue'
import PauseSetting from './components/PauseSetting.vue'
import ReportPicker from './components/ReportPicker.vue'
import SheetTabs from './components/SheetTabs.vue'
import StartOver from './components/StartOver.vue'
import ViewSwitch from './components/ViewSwitch.vue'
import { useWorkspace } from './composables/useWorkspace.js'
import { META_SEPARATOR, TOOL_NAME } from './constants/sheet.js'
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

const activeTabId = computed(() => sheetTabId(PANEL_ID, sheetNames.value.indexOf(activeSheetName.value)))

const reportMeta = computed(() => {
  const { fileName, loadedOn, period } = report.value
  const loadedEarlier = loadedOn === today ? [] : [`φορτώθηκε ${formatLongDate(loadedOn)}`]
  return [fileName, ...loadedEarlier, `περίοδος ${period}`, `σήμερα ${formatLongDate(today)}`].join(META_SEPARATOR)
})

async function loadFile(file) {
  loadReport(file.name, await file.text())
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
  <main
    class="page"
    @dragover.prevent="isDraggingOver = true"
    @dragleave="stopDraggingIfLeft"
    @drop.prevent="loadDroppedFile"
  >
    <ReportPicker
      v-if="report === null"
      :rejected-file-name="rejectedFileName"
      :is-dragging-over="isDraggingOver"
      @file="loadFile"
    />

    <template v-else>
      <header class="page-head">
        <div>
          <h1 class="page-title">{{ TOOL_NAME }}</h1>
          <p class="report-meta">{{ reportMeta }}</p>
        </div>
        <div class="page-actions">
          <StartOver @confirm="clear" />
          <FileButton label="Φόρτωσε άλλο report" @file="loadFile" />
          <ActionButton label="Κατέβασε το Excel" is-primary @click="downloadExcel" />
        </div>
      </header>

      <p v-if="rejectedFileName" class="load-error" role="alert">
        Το «{{ rejectedFileName }}» δεν είναι Campaign report, οπότε έμεινε το προηγούμενο. Χρειάζεται ο πίνακας των
        Campaigns σε .csv, με στήλες Campaign και Clicks.
      </p>

      <PauseSetting v-if="isByDay" :days="settings.shortestPauseInDays" @change="setShortestPause" />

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

      <ul class="notes">
        <li class="note">
          <span class="note-swatch" aria-hidden="true"></span>
          Πορτοκαλί κελί: το ποσοστό είναι κάτω από το μισό ή πάνω από το διπλάσιο του Days %. Έλεγξε το σύνολο δίπλα του.
        </li>
        <li class="note">
          Κάθε KPI έχει δική του γραμμή, με δικό του Total Target. Η πρώτη μπαίνει από τον τύπο της καμπάνιας: Views
          στα Video, Impressions στα Display, Clicks στα υπόλοιπα. Με «+ KPI» προσθέτεις γραμμή και με × την κρύβεις·
          οι κρυμμένες δεν βγαίνουν στο Excel. Το Total Cost είναι ένα για όλη την καμπάνια.
        </li>
        <li class="note">
          Με report ανά μέρα, η αρχή είναι η πρώτη μέρα με κίνηση και το τέλος η τελευταία. Αν η καμπάνια τρέχει ακόμα
          στο τέλος του report, το τέλος είναι 31/12. Από {{ settings.shortestPauseInDays }} μέρες στη σειρά χωρίς
          κίνηση και πάνω είναι παύση και δεν μετράνε στις μέρες. Τον αριθμό τον αλλάζεις πάνω από τις καρτέλες. Με
          report ανά μήνα ισχύουν τα ίδια, με ολόκληρους μήνες.
        </li>
        <li v-if="isKept" class="note">
          Το report και όσα γράφεις κρατιούνται σε αυτόν τον browser, οπότε μένουν και μετά από ανανέωση. Δεν φεύγουν από
          αυτόν τον υπολογιστή. Για να τα σβήσεις όλα, πάτα «Ξεκίνα από την αρχή» πάνω δεξιά.
        </li>
        <li v-else class="note">
          Αυτός ο browser δεν αφήνει τη σελίδα να κρατήσει τίποτα: αν την κλείσεις ή την ανανεώσεις, το report και όσα
          έγραψες χάνονται.
        </li>
        <li class="note">
          Το «Κατέβασε το Excel» βγάζει ένα αρχείο με ένα φύλλο για κάθε καρτέλα, με τις τιμές όπως είναι τώρα.
        </li>
      </ul>
    </template>
  </main>
</template>

<style scoped>
.page {
  min-height: 100dvh;
  padding: 40px 32px 72px;
}

.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 28px;
}

.page-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.page-title {
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
  letter-spacing: -0.02em;
  text-wrap: balance;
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

.notes {
  display: grid;
  gap: 8px;
  max-width: 720px;
  margin: 20px 0 0;
  padding: 0;
  color: var(--ink-soft);
  font-size: 15px;
  list-style: none;
}

.note-swatch {
  display: inline-block;
  position: relative;
  width: 14px;
  height: 14px;
  margin-right: 6px;
  overflow: hidden;
  border: 1px solid var(--mark-edge);
  border-radius: 4px;
  background: var(--mark);
  vertical-align: -2px;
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

@media (max-width: 640px) {
  .page {
    padding: 24px 16px 48px;
  }

  .page-title {
    font-size: 24px;
    line-height: 30px;
  }
}
</style>
