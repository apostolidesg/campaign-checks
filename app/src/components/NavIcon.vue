<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg class="nav-icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
    <template v-if="name === 'home'">
      <path d="M3.5 9L10 3.5 16.5 9" />
      <path d="M5 8v8h10V8" />
    </template>
    <template v-else-if="name === 'bars'">
      <path d="M4 6h12M4 10h8M4 14h10" />
    </template>
    <template v-else-if="name === 'table'">
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="M3 8h14M8 8v8" />
    </template>
    <template v-else-if="name === 'upload'">
      <path d="M10 13V4M6.5 7.5L10 4l3.5 3.5" />
      <path d="M4 12.5V15a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2.5" />
    </template>
    <template v-else-if="name === 'settings'">
      <path d="M4 6h7M15 6h1M4 14h1M9 14h7" />
      <circle cx="13" cy="6" r="2" />
      <circle cx="7" cy="14" r="2" />
    </template>
    <template v-else-if="name === 'help'">
      <circle cx="10" cy="10" r="7" />
      <path d="M8 8a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2v.5" />
      <path d="M10 14h.01" />
    </template>
  </svg>
</template>

<style scoped>
.nav-icon {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
