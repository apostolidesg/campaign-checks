<script setup>
defineProps({
  isPassed: { type: Boolean, required: true },
})
</script>

<template>
  <svg class="check-mark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    <path v-if="isPassed" d="M3.5 8.5l3 3 6-7" />
    <path v-else d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
</template>

<style scoped>
.check-mark {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
