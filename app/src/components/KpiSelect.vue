<script setup>
defineProps({
  value: { type: String, required: true },
  choices: { type: Array, required: true },
  label: { type: String, required: true },
})
const emit = defineEmits(['change'])
</script>

<template>
  <select class="kpi-select" :value="value" :aria-label="label" @change="emit('change', $event.target.value)">
    <option v-for="choice in choices" :key="choice" :value="choice">{{ choice }}</option>
  </select>
</template>

<style scoped>
.kpi-select {
  padding: 4px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  transition: border-color 140ms var(--ease-out);
}

.kpi-select:hover {
  border-color: var(--ink);
}

.kpi-select:focus-visible {
  border-color: var(--ink);
  outline-offset: 1px;
}
</style>
