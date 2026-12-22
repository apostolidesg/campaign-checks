<script setup>
import { ref } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { FEWEST_DAYS_IN_A_PAUSE } from '../constants/settings.js'
import { isPauseLength } from '../model/settings.js'
import { fillText } from '../util/fillText.js'
import NumberInput from './NumberInput.vue'

defineProps({
  days: { type: Number, required: true },
})
const emit = defineEmits(['change'])

const { texts: t } = useToolTexts()
const isRefused = ref(false)

function refuseWhenUnreadable(unreadableText) {
  isRefused.value = unreadableText !== ''
}

function change(typedDays) {
  isRefused.value = !isPauseLength(typedDays)
  if (!isRefused.value) emit('change', typedDays)
}
</script>

<template>
  <div class="pause-setting">
    <p class="pause-rule">
      {{ t.pause.before }}
      <NumberInput
        :value="days"
        kind="whole"
        :label="t.pause.label"
        @change="change"
        @wrong="refuseWhenUnreadable"
      />
      {{ t.pause.after }}
    </p>
    <p v-if="isRefused" class="pause-refused" role="alert">
      {{ fillText(t.pause.refused, { fewest: FEWEST_DAYS_IN_A_PAUSE }) }}
    </p>
  </div>
</template>

<style scoped>
.pause-setting {
  max-width: 720px;
  margin-bottom: 20px;
}

.pause-rule {
  color: var(--ink-soft);
  line-height: 36px;
}

.pause-rule .number-input {
  width: 64px;
  margin: 0 4px;
  color: var(--ink);
}

.pause-refused {
  margin-top: 4px;
  color: var(--wrong);
  font-weight: 500;
}
</style>
