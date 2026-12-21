<script setup>
import { SECTION } from '../constants/sections.js'
import CurrentData from './CurrentData.vue'
import PageHeader from './PageHeader.vue'

defineProps({
  report: { type: Object, default: null },
  sheetNames: { type: Array, default: () => [] },
})
const emit = defineEmits(['go'])
</script>

<template>
  <div class="overview">
    <PageHeader title="Επισκόπηση" description="Πού βρίσκονται οι καμπάνιες σήμερα, με μια ματιά." />

    <section v-if="report === null" class="card empty" aria-labelledby="empty-title">
      <h2 id="empty-title" class="empty-title">Δεν έχει φορτωθεί report ακόμα</h2>
      <p class="empty-text">Φόρτωσε το Campaign report του Google Ads για να δεις πού βρίσκεται κάθε καμπάνια.</p>
      <a :href="`#${SECTION.IMPORT}`" class="empty-action" @click.prevent="emit('go', SECTION.IMPORT)">
        Φόρτωση report
      </a>
    </section>

    <CurrentData v-else class="overview-data" :report="report" :sheet-names="sheetNames" />
  </div>
</template>

<style scoped>
.overview {
  display: grid;
  gap: 16px;
  align-content: start;
  max-width: 760px;
}

.overview > .page-head {
  margin-bottom: 0;
}

.overview-data {
  max-width: 360px;
}

.empty {
  display: grid;
  justify-items: start;
  gap: 8px;
}

.empty-title {
  font-size: 17px;
  font-weight: 700;
}

.empty-text {
  color: var(--ink-soft);
}

.empty-action {
  margin-top: 8px;
  padding: 10px 18px;
  border-radius: var(--radius-control);
  background: var(--ink);
  color: var(--surface);
  font-weight: 600;
  text-decoration: none;
}

.empty-action:hover {
  background: var(--accent);
}
</style>
