<script setup>
defineProps({
  label: { type: String, required: true },
  isPrimary: { type: Boolean, default: false },
  isDanger: { type: Boolean, default: false },
})
</script>

<template>
  <button type="button" class="action-button" :class="{ 'action-button--primary': isPrimary, 'action-button--danger': isDanger }">
    {{ label }}
  </button>
</template>

<style scoped>
.action-button {
  padding: 9px 18px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-control);
  background: var(--surface);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out);
}

.action-button:hover {
  border-color: var(--ink);
  background: var(--well);
}

.action-button--primary {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--surface);
}

.action-button--primary:hover {
  border-color: var(--ink-hover);
  background: var(--ink-hover);
}
.action-button--danger,
.action-button--danger:hover {
  border-color: var(--wrong);
  background: var(--wrong);
  color: var(--surface);
}

.action-button--danger:hover {
  filter: brightness(0.9);
}
</style>
