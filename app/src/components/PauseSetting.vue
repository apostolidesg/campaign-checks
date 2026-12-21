<script setup>
import { ref } from 'vue'
import { FEWEST_DAYS_IN_A_PAUSE } from '../constants/settings.js'
import { isPauseLength } from '../model/settings.js'
import NumberInput from './NumberInput.vue'

defineProps({
  days: { type: Number, required: true },
})
const emit = defineEmits(['change'])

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
      Παύση είναι από
      <NumberInput
        :value="days"
        kind="whole"
        label="Από πόσες μέρες στη σειρά χωρίς κίνηση είναι παύση"
        @change="change"
        @wrong="refuseWhenUnreadable"
      />
      μέρες στη σειρά χωρίς κίνηση και πάνω. Λιγότερες μετράνε σαν μέρες που η καμπάνια έτρεχε.
    </p>
    <p v-if="isRefused" class="pause-refused" role="alert">
      Γράψε ακέραιο αριθμό, από {{ FEWEST_DAYS_IN_A_PAUSE }} και πάνω. Έμεινε ο προηγούμενος.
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
