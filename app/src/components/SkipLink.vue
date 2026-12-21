<script setup>
import { MAIN_ID, SKIP_LINK_TEXT } from '../constants/site.js'

function skipToMain() {
  document.getElementById(MAIN_ID)?.focus()
}
</script>

<template>
  <a :href="`#${MAIN_ID}`" class="skip-link" @click.prevent="skipToMain">{{ SKIP_LINK_TEXT }}</a>
</template>
