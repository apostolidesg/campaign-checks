<script setup>
import { useToolTexts } from '../composables/useToolTexts.js'
import { fillText } from '../util/fillText.js'
import CheckMark from './CheckMark.vue'

defineProps({
  kpi: { type: String, required: true },
  plan: { type: String, required: true },
  canHide: { type: Boolean, default: false },
  kpisToAdd: { type: Array, default: () => [] },
})
const emit = defineEmits(['hide', 'add'])

const { texts: t } = useToolTexts()

function addChosen(event) {
  const kpi = event.target.value
  event.target.value = ''
  if (kpi) emit('add', kpi)
}
</script>

<template>
  <div class="kpi-cell">
    <span class="kpi-name">{{ kpi }}</span>
    <button
      v-if="canHide"
      type="button"
      class="kpi-hide"
      :aria-label="fillText(t.table.hideKpi, { kpi, plan })"
      :title="fillText(t.table.hideKpiShort, { kpi })"
      @click="emit('hide')"
    >
      <CheckMark :is-passed="false" />
    </button>
    <select v-if="kpisToAdd.length" class="kpi-add" :aria-label="fillText(t.table.addKpi, { plan })" @change="addChosen">
      <option value="">+ KPI</option>
      <option v-for="choice in kpisToAdd" :key="choice" :value="choice">{{ choice }}</option>
    </select>
  </div>
</template>

<style scoped>
.kpi-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.kpi-name {
  font-weight: 600;
}

.kpi-hide {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--ink-soft);
  cursor: pointer;
  transition: border-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.kpi-hide:hover {
  border-color: var(--line-strong);
  color: var(--ink);
}

.kpi-add {
  padding: 2px 6px;
  border: 1px dashed var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.kpi-add:hover {
  border-color: var(--ink);
  color: var(--ink);
}
</style>
