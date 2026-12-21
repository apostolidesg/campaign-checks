<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  meta: { type: String, default: '' },
})
</script>

<template>
  <header class="page-head">
    <div class="page-heading">
      <h1 class="page-title" tabindex="-1">{{ title }}</h1>
      <p v-if="description" class="page-description">{{ description }}</p>
      <p v-if="meta" class="page-meta">{{ meta }}</p>
    </div>
    <div v-if="$slots.actions" class="page-actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 24px;
}

.page-heading {
  display: grid;
  flex: 1 1 420px;
  gap: 4px;
  max-width: 72ch;
}

.page-title {
  font-size: 26px;
  font-weight: 700;
  line-height: 32px;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.page-title:focus {
  outline: none;
}

.page-description {
  color: var(--ink-soft);
}

.page-meta {
  color: var(--ink-soft);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.page-actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
