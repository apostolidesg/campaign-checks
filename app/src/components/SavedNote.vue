<script setup>
import { nextTick, ref, useTemplateRef } from 'vue'

defineProps({
  isKept: { type: Boolean, required: true },
})
const emit = defineEmits(['clear'])

const isAsking = ref(false)
const askButton = useTemplateRef('askButton')
const keepButton = useTemplateRef('keepButton')

async function ask() {
  isAsking.value = true
  await nextTick()
  keepButton.value.focus()
}

async function keep() {
  isAsking.value = false
  await nextTick()
  askButton.value.focus()
}
</script>

<template>
  <li v-if="isKept" class="note">
    Το report και όσα γράφεις κρατιούνται σε αυτόν τον browser, οπότε μένουν και μετά από ανανέωση. Δεν φεύγουν από αυτόν
    τον υπολογιστή.
    <template v-if="isAsking">
      Να σβηστούν το report και όσα έγραψες;
      <button type="button" class="text-button" @click="emit('clear')">Ναι, σβήσ' τα</button>
      <button ref="keepButton" type="button" class="text-button" @click="keep">Όχι</button>
    </template>
    <button v-else ref="askButton" type="button" class="text-button" @click="ask">Καθάρισέ τα</button>
  </li>
  <li v-else class="note">
    Αυτός ο browser δεν αφήνει τη σελίδα να κρατήσει τίποτα: αν την κλείσεις ή την ανανεώσεις, το report και όσα έγραψες
    χάνονται.
  </li>
</template>

<style scoped>
.text-button {
  margin-left: 6px;
  padding: 0;
  border: 0;
  background: none;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.text-button:hover {
  color: var(--ink);
}
</style>
