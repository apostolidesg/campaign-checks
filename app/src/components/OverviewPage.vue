<script setup>
import { SECTION } from '../constants/sections.js'
import AttentionList from './AttentionList.vue'
import CurrentData from './CurrentData.vue'
import PageHeader from './PageHeader.vue'

defineProps({
  report: { type: Object, default: null },
  sheetNames: { type: Array, default: () => [] },
  wasCleared: { type: Boolean, default: false },
  attention: { type: Object, default: null },
  year: { type: String, default: '' },
  meta: { type: String, default: '' },
})
const emit = defineEmits(['go', 'open-tables'])
</script>

<template>
  <div class="overview">
    <PageHeader title="Επισκόπηση" description="Πού βρίσκονται οι καμπάνιες σήμερα, με μια ματιά." :meta="meta" />

    <div class="overview-grid">
      <div class="overview-main">
        <section v-if="report === null" class="card empty" aria-labelledby="empty-title">
          <p v-if="wasCleared" class="cleared" role="status">
            Σβήστηκαν το report και όσα είχες γράψει, από αυτόν τον browser.
          </p>
          <h2 id="empty-title" class="empty-title">Δεν έχει φορτωθεί report ακόμα</h2>
          <p class="empty-text">Φόρτωσε το Campaign report του Google Ads για να δεις πού βρίσκεται κάθε καμπάνια.</p>
          <a :href="`#${SECTION.IMPORT}`" class="empty-action" @click.prevent="emit('go', SECTION.IMPORT)">
            Φόρτωση report
          </a>
        </section>
        <AttentionList v-else-if="attention" :attention="attention" :year="year" @open-tables="emit('open-tables', year)" />
      </div>
      <aside v-if="report" class="overview-aside" aria-labelledby="current-data-title">
        <CurrentData :report="report" :sheet-names="sheetNames" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.overview-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  align-items: start;
  gap: 24px;
  max-width: 1120px;
}

.overview-main {
  display: grid;
  gap: 16px;
  min-width: 0;
}

.overview-aside {
  position: sticky;
  top: 24px;
}

@media (max-width: 1100px) {
  .overview-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .overview-aside {
    position: static;
  }
}

.empty {
  display: grid;
  justify-items: start;
  gap: 8px;
}

.cleared {
  align-self: stretch;
  margin-bottom: 8px;
  padding: 10px 14px;
  border-radius: var(--radius-control);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 14px;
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
