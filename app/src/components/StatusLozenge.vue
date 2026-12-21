<script setup>
import { TONE } from '../constants/tones.js'
import CheckMark from './CheckMark.vue'

defineProps({
  status: { type: Object, default: null },
  rule: { type: String, required: true },
})
</script>

<template>
  <span v-if="status" class="lozenge" :class="`lozenge--${status.tone}`" :title="rule">
    <CheckMark :is-passed="status.tone === TONE.PASSED" />
    {{ status.label }}
  </span>
  <span v-else class="lozenge-empty" :title="`Χωρίς σύνολο ακόμα. ${rule}`">–</span>
</template>

<style scoped>
.lozenge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px 2px 6px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
  white-space: nowrap;
}

.lozenge--passed {
  background: var(--right-soft);
  color: var(--right);
}

.lozenge--failed {
  background: var(--wrong-soft);
  color: var(--wrong);
}

.lozenge-empty {
  color: var(--ink-soft);
  font-size: 13px;
}
</style>
