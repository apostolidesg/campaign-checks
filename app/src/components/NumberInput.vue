<script setup>
import { computed, ref } from 'vue'
import { formatCell } from '../util/format.js'
import { parseTypedNumber, toDraft } from '../util/typedNumber.js'

const props = defineProps({
  value: { type: Number, default: null },
  kind: { type: String, required: true },
  label: { type: String, required: true },
  placeholder: { type: String, default: '' },
})
const emit = defineEmits(['change', 'wrong'])

const draft = ref('')
const isEditing = ref(false)
const isWrong = ref(false)

const shownText = computed(() => (isEditing.value || isWrong.value ? draft.value : formatCell(props.value, props.kind)))

function startEditing() {
  if (!isWrong.value) draft.value = toDraft(props.value)
  isEditing.value = true
}

function finishEditing() {
  if (!isEditing.value) return
  isEditing.value = false

  const typedNumber = parseTypedNumber(draft.value)
  isWrong.value = Number.isNaN(typedNumber)
  emit('wrong', isWrong.value ? draft.value : '')
  if (!isWrong.value) emit('change', typedNumber)
}

function cancelEditing(event) {
  draft.value = toDraft(props.value)
  isWrong.value = false
  isEditing.value = false
  emit('wrong', '')
  event.target.blur()
}
</script>

<template>
  <input
    class="number-input"
    type="text"
    inputmode="decimal"
    autocomplete="off"
    :value="shownText"
    :aria-label="label"
    :placeholder="placeholder"
    :aria-invalid="isWrong"
    @focus="startEditing"
    @input="draft = $event.target.value"
    @blur="finishEditing"
    @keydown.enter="$event.target.blur()"
    @keydown.esc="cancelEditing"
  />
</template>

<style scoped>
.number-input::placeholder {
  color: var(--ink-soft);
  opacity: 1;
}

.number-input {
  width: 112px;
  padding: 4px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  text-align: center;
  caret-color: var(--ink);
  transition: border-color 140ms var(--ease-out);
}

.number-input:hover {
  border-color: var(--ink);
}

.number-input:focus-visible {
  border-color: var(--ink);
  outline-offset: 1px;
}

.number-input[aria-invalid='true'] {
  border-color: var(--wrong);
  color: var(--wrong);
}
</style>
