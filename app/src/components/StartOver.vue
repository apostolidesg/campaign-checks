<script setup>
import { useTemplateRef } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { fillText } from '../util/fillText.js'
import ActionButton from './ActionButton.vue'

defineProps({
  fileName: { type: String, required: true },
  period: { type: String, default: '' },
})
const emit = defineEmits(['confirm', 'download'])

const { texts: t } = useToolTexts()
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
  <ActionButton ref="opener" :label="t.startOver.button" is-danger @click="ask" />

  <dialog ref="dialog" class="erase-dialog" aria-labelledby="erase-title" @cancel.prevent="close">
    <h2 id="erase-title" class="erase-title">{{ t.startOver.title }}</h2>
    <p>
      {{ fillText(t.startOver.report, { fileName }) }}<template v-if="period">{{ fillText(t.startOver.period, { period }) }}</template>{{ t.startOver.rest }}
    </p>
    <button type="button" class="erase-download" @click="emit('download')">{{ t.startOver.download }}</button>
    <div class="erase-actions">
      <ActionButton :label="t.startOver.keep" autofocus @click="close" />
      <ActionButton :label="t.startOver.erase" is-danger @click="confirm" />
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
  background: var(--backdrop);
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
