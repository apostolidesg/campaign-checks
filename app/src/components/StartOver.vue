<script setup>
import { useTemplateRef } from 'vue'
import ActionButton from './ActionButton.vue'

defineProps({
  fileName: { type: String, required: true },
  period: { type: String, default: '' },
})
const emit = defineEmits(['confirm', 'download'])

const dialog = useTemplateRef('dialog')
const opener = useTemplateRef('opener')

function ask() {
  dialog.value.showModal()
}

function close() {
  dialog.value.close()
  opener.value.$el.focus()
}

function confirm() {
  dialog.value.close()
  emit('confirm')
}
</script>

<template>
  <ActionButton ref="opener" label="Ξεκίνα από την αρχή" is-danger @click="ask" />

  <dialog ref="dialog" class="erase-dialog" aria-labelledby="erase-title" @cancel.prevent="close">
    <h2 id="erase-title" class="erase-title">Να σβηστούν όλα τα δεδομένα αυτού του browser;</h2>
    <p>
      Σβήνεται το report «{{ fileName }}»<template v-if="period">, περίοδος {{ period }}</template>, και κάθε budget,
      στόχος και KPI που έγραψες. Δεν αναιρείται.
    </p>
    <button type="button" class="erase-download" @click="emit('download')">Κατέβασε πρώτα το Excel</button>
    <div class="erase-actions">
      <ActionButton label="Κράτα τα δεδομένα" autofocus @click="close" />
      <ActionButton label="Σβήσε τα όλα" is-danger @click="confirm" />
    </div>
  </dialog>
</template>

<style scoped>
.erase-dialog {
  max-width: min(480px, calc(100vw - 32px));
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);
  background: var(--surface);
  color: var(--ink);
}

.erase-dialog::backdrop {
  background: rgb(15 23 42 / 0.4);
}

.erase-title {
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
}

.erase-download {
  margin-top: 12px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.erase-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
}
</style>
