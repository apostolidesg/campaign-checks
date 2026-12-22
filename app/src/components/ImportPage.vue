<script setup>
import { computed } from 'vue'
import { PREVIEW_ROW_COUNT } from '../constants/googleAds.js'
import { useToolTexts } from '../composables/useToolTexts.js'
import { reportPreview } from '../model/reportPreview.js'
import { fillText } from '../util/fillText.js'
import CurrentData from './CurrentData.vue'
import FileButton from './FileButton.vue'
import PageHeader from './PageHeader.vue'

const props = defineProps({
  report: { type: Object, default: null },
  sheetNames: { type: Array, default: () => [] },
  isDraggingOver: { type: Boolean, default: false },
  isKept: { type: Boolean, default: false },
  isStorageFull: { type: Boolean, default: false },
})
const emit = defineEmits(['file', 'show-campaigns'])

const { texts: t } = useToolTexts()

const preview = computed(() => (props.report === null ? null : reportPreview(props.report.text, PREVIEW_ROW_COUNT)))
</script>

<template>
  <div class="page-grid">
    <div class="page-main">
      <PageHeader
        :title="t.import.title"
        :description="t.import.description"
      />

      <section class="card" aria-labelledby="file-title">
        <h2 id="file-title" class="card-title">{{ t.import.fileTitle }}</h2>
        <div class="drop-area" :class="{ 'drop-area--over': isDraggingOver }">
          <p class="drop-text">{{ t.import.drop }}</p>
          <p class="drop-format">{{ t.import.accepted }}</p>
          <FileButton :label="report ? t.import.chooseOther : t.import.choose" is-primary @file="emit('file', $event)" />
        </div>

        <p v-if="report && isKept" class="notice notice--kept">
          {{ t.import.kept }}
        </p>
        <p v-else-if="report && isStorageFull" class="notice notice--wrong">
          {{ t.import.full }}
        </p>
        <p v-else-if="report" class="notice notice--wrong">
          {{ t.import.refused }}
        </p>
      </section>

      <section v-if="preview" class="card" aria-labelledby="preview-title">
        <div class="card-head">
          <h2 id="preview-title" class="card-title">{{ t.import.previewTitle }}</h2>
          <button type="button" class="link-button" @click="emit('show-campaigns')">{{ t.import.showCampaigns }}</button>
        </div>
        <p class="card-note">{{ fillText(t.import.previewNote, { count: preview.rowCount }) }}</p>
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

      <section class="card" aria-labelledby="steps-title">
        <h2 id="steps-title" class="card-title">{{ t.import.stepsTitle }}</h2>
        <ol class="steps">
          <li v-for="(step, key) in t.import.steps" :key="key">{{ step }}</li>
        </ol>
        <p class="card-note">
          {{ t.import.stepsNote }}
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

.drop-format {
  margin-top: -8px;
  color: var(--ink-soft);
  font-size: 14px;
  text-align: center;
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
