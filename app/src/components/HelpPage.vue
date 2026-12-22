<script setup>
import { computed } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { fillText } from '../util/fillText.js'
import MixedText from './MixedText.vue'
import PageHeader from './PageHeader.vue'

const props = defineProps({
  pauseDays: { type: Number, required: true },
})

const { texts: t } = useToolTexts()

const parts = computed(() => {
  const help = t.value.help
  return [
    { id: 'help-orange', title: help.orangeTitle, text: help.orange },
    { id: 'help-checks', title: help.checksTitle, text: help.checks },
    { id: 'help-kpi', title: help.kpiTitle, text: help.kpi },
    { id: 'help-dates', title: help.datesTitle, text: fillText(help.dates, { days: props.pauseDays }) },
    { id: 'help-keep', title: help.keepTitle, text: help.keep },
  ]
})
</script>

<template>
  <div class="help">
    <PageHeader :title="t.help.title" :description="t.help.description" />

    <section v-for="part in parts" :key="part.id" class="card" :aria-labelledby="part.id">
      <h2 :id="part.id" class="help-title">{{ part.title }}</h2>
      <p><MixedText :parts="part.text" /></p>
    </section>
  </div>
</template>

<style scoped>
.help {
  display: grid;
  gap: 16px;
  max-width: 760px;
}

.help > .page-head {
  margin-bottom: 0;
}

.help-title {
  margin-bottom: 6px;
  font-size: 15px;
  font-weight: 700;
}

.help p {
  color: var(--ink-soft);
}
</style>
