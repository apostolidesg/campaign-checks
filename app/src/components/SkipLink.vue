<script setup>
import { useTexts } from '../composables/useTexts.js'
import { MAIN_ID } from '../constants/site.js'

const { texts } = useTexts()

function skipToMain() {
  document.getElementById(MAIN_ID)?.focus()
}
</script>

<template>
  <a :href="`#${MAIN_ID}`" class="skip-link" @click.prevent="skipToMain">{{ texts.site.skipLink }}</a>
</template>
