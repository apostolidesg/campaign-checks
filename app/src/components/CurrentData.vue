<script setup>
import { computed } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { formatLongDate } from '../util/format.js'

const props = defineProps({
  report: { type: Object, default: null },
  sheetNames: { type: Array, default: () => [] },
})

const { texts: t, language } = useToolTexts()

const facts = computed(() => {
  if (props.report === null) return []
  const { fileName, period, loadedOn, campaigns } = props.report
  return [
    { name: t.value.currentData.file, value: fileName },
    { name: t.value.currentData.period, value: period || '–' },
    { name: t.value.currentData.campaigns, value: String(campaigns.length) },
    { name: t.value.currentData.sheets, value: props.sheetNames.join(', ') },
    { name: t.value.currentData.loaded, value: formatLongDate(loadedOn, language.value) },
  ]
})
</script>

<template>
  <section class="card current-data" aria-labelledby="current-data-title">
    <h2 id="current-data-title" class="card-title">{{ t.currentData.title }}</h2>
    <dl v-if="report" class="facts">
      <div v-for="fact in facts" :key="fact.name" class="fact">
        <dt class="fact-name">{{ fact.name }}</dt>
        <dd class="fact-value">{{ fact.value }}</dd>
      </div>
    </dl>
    <p v-else class="empty">{{ t.currentData.empty }}</p>
    <p v-if="report" class="kept">{{ t.currentData.kept }}</p>
  </section>
</template>

<style scoped>
.card-title {
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 700;
}

.facts {
  display: grid;
  gap: 10px;
  margin: 0;
}

.fact-name {
  color: var(--ink-soft);
  font-size: 13px;
}

.fact-value {
  margin: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.kept {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
  font-size: 13px;
}

.empty {
  color: var(--ink-soft);
}
</style>
