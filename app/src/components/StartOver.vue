<script setup>
import { nextTick, ref, useTemplateRef } from 'vue'
import ActionButton from './ActionButton.vue'

const emit = defineEmits(['confirm'])

const isAsking = ref(false)
const askButton = useTemplateRef('askButton')
const keepButton = useTemplateRef('keepButton')

async function ask() {
  isAsking.value = true
  await nextTick()
  keepButton.value.$el.focus()
}

async function keep() {
  isAsking.value = false
  await nextTick()
  askButton.value.$el.focus()
}
</script>

<template>
  <div v-if="isAsking" class="start-over" role="group" aria-labelledby="start-over-question">
    <p id="start-over-question" class="start-over-question">Να σβηστούν το report και όσα έγραψες;</p>
    <ActionButton label="Ναι, σβήσ' τα" @click="emit('confirm')" />
    <ActionButton ref="keepButton" label="Όχι" @click="keep" />
  </div>
  <ActionButton v-else ref="askButton" label="Ξεκίνα από την αρχή" @click="ask" />
</template>

<style scoped>
.start-over {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.start-over-question {
  font-weight: 600;
}
</style>
