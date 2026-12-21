<script setup>
import { useTemplateRef } from 'vue'
import ActionButton from './ActionButton.vue'

defineProps({
  label: { type: String, required: true },
  isPrimary: { type: Boolean, default: false },
})
const emit = defineEmits(['file'])
const fileInput = useTemplateRef('fileInput')

function passFile(event) {
  const [file] = event.target.files
  if (file) emit('file', file)
  event.target.value = ''
}
</script>

<template>
  <ActionButton :label="label" :is-primary="isPrimary" @click="fileInput.click()" />
  <input
    ref="fileInput"
    class="visually-hidden"
    type="file"
    accept=".csv,text/csv"
    tabindex="-1"
    aria-hidden="true"
    @change="passFile"
  />
</template>
