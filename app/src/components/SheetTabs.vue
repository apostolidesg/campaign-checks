<script setup>
import { computed } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { NOT_A_TAB_STOP, STEP_BY_KEY, TAB_STOP } from '../constants/tabs.js'
import { sheetTabId } from '../util/sheetTabId.js'

const props = defineProps({
  names: { type: Array, required: true },
  panelId: { type: String, required: true },
})
const activeName = defineModel({ type: String, required: true })
const { texts: t } = useToolTexts()

const tabs = computed(() =>
  props.names.map((name, index) => {
    const isActive = name === activeName.value
    return { name, id: sheetTabId(props.panelId, index), isActive, tabindex: isActive ? TAB_STOP : NOT_A_TAB_STOP }
  }),
)

function moveWithArrows(event, index) {
  const step = STEP_BY_KEY[event.key]
  if (!step) return
  event.preventDefault()

  const nextIndex = (index + step + props.names.length) % props.names.length
  activeName.value = props.names[nextIndex]
  event.currentTarget.parentElement.children[nextIndex].focus()
}
</script>

<template>
  <div class="sheet-tabs" role="tablist" :aria-label="t.sheets.tabsLabel">
    <button
      v-for="(tab, index) in tabs"
      :id="tab.id"
      :key="tab.name"
      type="button"
      role="tab"
      class="sheet-tab"
      :class="{ 'sheet-tab--active': tab.isActive }"
      :aria-selected="tab.isActive"
      :aria-controls="panelId"
      :tabindex="tab.tabindex"
      @click="activeName = tab.name"
      @keydown="moveWithArrows($event, index)"
    >
      {{ tab.name }}
    </button>
  </div>
</template>

<style scoped>
.sheet-tabs {
  display: inline-flex;
  max-width: 100%;
  gap: 2px;
  padding: 3px;
  overflow-x: auto;
  border-radius: 999px;
  background: var(--line);
}

.sheet-tab {
  padding: 6px 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink-soft);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out);
}

.sheet-tab:hover {
  color: var(--ink);
}

.sheet-tab--active {
  background: var(--surface);
  color: var(--ink);
}
</style>
