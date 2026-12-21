<script setup>
import { VIEW_LABELS } from '../constants/views.js'

const activeView = defineModel({ type: String, required: true })
</script>

<template>
  <div class="view-switch" role="group" aria-label="Όψη">
    <button
      v-for="view in VIEW_LABELS"
      :key="view.key"
      type="button"
      class="view-option"
      :class="{ 'view-option--active': view.key === activeView }"
      :aria-pressed="view.key === activeView"
      @click="activeView = view.key"
    >
      {{ view.label }}
    </button>
  </div>
</template>

<style scoped>
.view-switch {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-control);
  background: var(--surface);
}

.view-option {
  padding: 4px 12px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ink-soft);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.view-option:hover {
  color: var(--ink);
}

.view-option--active {
  background: var(--ink);
  color: var(--surface);
}

.view-option--active:hover {
  color: var(--surface);
}
</style>
