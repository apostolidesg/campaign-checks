<script setup>
import { computed } from 'vue'
import { FULL_SHARE, PERCENT_SCALE } from '../constants/pacing.js'
import { useToolTexts } from '../composables/useToolTexts.js'
import { fillText } from '../util/fillText.js'
import { formatCell } from '../util/format.js'

const props = defineProps({
  value: { type: Number, default: null },
  expected: { type: Number, default: null },
  isOff: { type: Boolean, default: false },
  label: { type: String, required: true },
})

const { texts: t } = useToolTexts()

const asPercent = (fraction) => `${Math.round(Math.min(Math.max(fraction, 0), FULL_SHARE) * PERCENT_SCALE)}%`

const geometry = computed(() => ({
  '--fill': props.value === null ? '0%' : asPercent(props.value),
  '--expected': props.expected === null ? '0%' : asPercent(props.expected),
}))

const spoken = computed(() => {
  const reached = formatCell(props.value, 'percent')
  const expected = props.expected === null ? '' : fillText(t.value.pacing.expected, { percent: formatCell(props.expected, 'percent') })
  return `${props.label} ${reached}${expected}`
})
</script>

<template>
  <div v-if="value !== null" class="pacing" :class="{ 'pacing--off': isOff, 'pacing--past-full': value > FULL_SHARE }">
    <span class="pacing-value" aria-hidden="true">{{ formatCell(value, 'percent') }}</span>
    <span class="pacing-track" :style="geometry" aria-hidden="true">
      <span class="pacing-fill"></span>
      <span v-if="expected !== null" class="pacing-expected"></span>
    </span>
    <span class="visually-hidden">{{ spoken }}</span>
  </div>
  <span v-else class="pacing-empty">–</span>
</template>

<style scoped>
.pacing {
  display: grid;
  grid-template-columns: 44px 1fr;
  align-items: center;
  gap: 8px;
  min-width: 120px;
}

.pacing-value {
  font-weight: 600;
  text-align: right;
}

.pacing-track {
  position: relative;
  height: 8px;
  border-radius: 999px;
  background: var(--track);
}

.pacing-fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: var(--fill);
  border-radius: inherit;
  background: var(--ink-soft);
  transition: width 320ms var(--ease-out);
}

.pacing-expected {
  position: absolute;
  top: -4px;
  bottom: -4px;
  left: var(--expected);
  width: 2px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--ink);
}

.pacing--off .pacing-value {
  color: var(--amber);
}

.pacing--off .pacing-fill,
.pacing--past-full .pacing-fill {
  background: var(--amber);
}

.pacing-empty {
  color: var(--ink-soft);
}
</style>
