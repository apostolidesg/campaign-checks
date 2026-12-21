<script setup>
import { computed } from 'vue'
import { PREVIEW_ROW_COUNT } from '../constants/googleAds.js'
import { reportPreview } from '../model/reportPreview.js'
import CurrentData from './CurrentData.vue'
import FileButton from './FileButton.vue'
import PageHeader from './PageHeader.vue'
import PauseSetting from './PauseSetting.vue'

const props = defineProps({
  report: { type: Object, default: null },
  sheetNames: { type: Array, default: () => [] },
  rejectedFileName: { type: String, default: '' },
  isDraggingOver: { type: Boolean, default: false },
  isKept: { type: Boolean, default: false },
  isByDay: { type: Boolean, default: false },
  pauseDays: { type: Number, required: true },
})
const emit = defineEmits(['file', 'pause', 'show-campaigns'])

const preview = computed(() => (props.report === null ? null : reportPreview(props.report.text, PREVIEW_ROW_COUNT)))
</script>

<template>
  <div class="page-grid">
    <div class="page-main">
      <PageHeader
        title="Φόρτωση report"
        description="Δώσε το Campaign report του Google Ads και δες πού βρίσκεται κάθε καμπάνια σε μέρες, στόχο και κόστος."
      />

      <section class="card" aria-labelledby="file-title">
        <h2 id="file-title" class="card-title">Αρχείο</h2>
        <div class="drop-area" :class="{ 'drop-area--over': isDraggingOver }">
          <p class="drop-text">Σύρε εδώ το αρχείο .csv</p>
          <FileButton :label="report ? 'Διάλεξε άλλο αρχείο' : 'Διάλεξε αρχείο'" is-primary @file="emit('file', $event)" />
        </div>

        <p v-if="rejectedFileName" class="notice notice--wrong" role="alert">
          Το «{{ rejectedFileName }}» δεν είναι Campaign report: δεν βρήκα καμπάνιες με στήλες Campaign και Clicks.
          Κατέβασε τον πίνακα των Campaigns, όχι το γράφημα.
        </p>
        <p v-else-if="report && isKept" class="notice notice--kept">
          Το report και όσα γράφεις κρατιούνται σε αυτόν τον browser, και μένουν μετά από ανανέωση. Αν φορτώσεις νεότερο
          report, τα σύνολα που έγραψες μένουν.
        </p>
        <p v-else-if="report" class="notice notice--wrong">
          Αυτός ο browser δεν αφήνει τη σελίδα να κρατήσει τίποτα: αν την κλείσεις ή την ανανεώσεις, το report και όσα
          έγραψες χάνονται.
        </p>
      </section>

      <section v-if="preview" class="card" aria-labelledby="preview-title">
        <div class="card-head">
          <h2 id="preview-title" class="card-title">Οι πρώτες γραμμές του αρχείου</h2>
          <button type="button" class="link-button" @click="emit('show-campaigns')">Δες τις καμπάνιες</button>
        </div>
        <p class="card-note">{{ preview.rowCount }} γραμμές. Αν δεν είναι αυτό που περίμενες, διάλεξε άλλο αρχείο.</p>
        <div class="preview-frame" tabindex="0" role="region" aria-labelledby="preview-title">
          <table class="preview">
            <thead>
              <tr>
                <th v-for="column in preview.columns" :key="column" scope="col">{{ column }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in preview.rows" :key="index">
                <td v-for="(cell, column) in row" :key="column">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section v-if="isByDay" class="card" aria-labelledby="settings-title">
        <h2 id="settings-title" class="card-title">Ρυθμίσεις</h2>
        <PauseSetting :days="pauseDays" @change="emit('pause', $event)" />
      </section>

      <section class="card" aria-labelledby="steps-title">
        <h2 id="steps-title" class="card-title">Πώς κατεβάζεις το report</h2>
        <ol class="steps">
          <li>Στο Google Ads άνοιξε τα Campaigns.</li>
          <li>Διάλεξε για περίοδο τη χρονιά που θέλεις, για παράδειγμα από 1 Ιανουαρίου ως σήμερα.</li>
          <li>Πάτα το Download του πίνακα και μετά More options.</li>
          <li>Στα Segments βάλε το Day.</li>
          <li>Διάλεξε .csv και πάτα Download.</li>
        </ol>
        <p class="card-note">
          Έτσι η σελίδα βρίσκει μόνη της ποια μέρα ξεκίνησε και ποια σταμάτησε κάθε καμπάνια. Δουλεύουν ακόμα το report με
          Segment Month, με ακρίβεια μήνα, και το All time με Segment Year, που βάζει κάθε καμπάνια από 1/1 ως 31/12.
        </p>
      </section>
    </div>

    <CurrentData class="page-aside" :report="report" :sheet-names="sheetNames" />
  </div>
</template>

<style scoped>
.page-grid {
  display: grid;
  grid-template-columns: minmax(0, 760px) 280px;
  align-items: start;
  gap: 24px;
}

.page-main {
  display: grid;
  gap: 16px;
}

.page-main > .page-head {
  margin-bottom: 0;
}

.page-aside {
  position: sticky;
  top: 24px;
}

.card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.card-title {
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 700;
}

.card-note {
  margin-top: 12px;
  color: var(--ink-soft);
  font-size: 14px;
}

.card-head + .card-note {
  margin-top: -4px;
  margin-bottom: 12px;
}

.drop-area {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding: 32px 24px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-panel);
  background: var(--well);
  transition: background-color 180ms var(--ease-out), border-color 180ms var(--ease-out);
}

.drop-area--over {
  border-style: solid;
  border-color: var(--accent);
  background: var(--accent-soft);
}

.drop-text {
  font-weight: 600;
}

.notice {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-control);
  font-size: 14px;
}

.notice--kept {
  background: var(--accent-soft);
  color: var(--accent);
}

.notice--wrong {
  background: var(--wrong-soft);
  color: var(--wrong);
}

.link-button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.preview-frame {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius-control);
}

.preview {
  min-width: 100%;
  border-spacing: 0;
  font-family: var(--font-data);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.preview th,
.preview td {
  padding: 6px 10px;
  border-bottom: 1px solid var(--line);
  text-align: left;
}

.preview th {
  background: var(--well);
  color: var(--ink-soft);
  font-weight: 600;
}

.preview tr:last-child td {
  border-bottom: 0;
}

.page-main :deep(.pause-setting) {
  margin-bottom: 0;
}

.steps {
  padding-left: 20px;
  color: var(--ink-soft);
}

.steps li + li {
  margin-top: 4px;
}

@media (max-width: 1100px) {
  .page-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .page-aside {
    position: static;
    order: -1;
  }
}
</style>
