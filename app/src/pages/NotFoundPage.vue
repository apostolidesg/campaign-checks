<script setup>
import { RouterLink } from 'vue-router'
import { PATH } from '../constants/routes.js'
</script>

<template>
  <main class="page">
    <h1>Η σελίδα δεν βρέθηκε</h1>
    <RouterLink :to="PATH.LANDING">Πήγαινε στην αρχική</RouterLink>
  </main>
</template>

<style scoped>
.page {
  display: grid;
  gap: 16px;
  justify-items: start;
  padding: 40px 32px;
}
</style>
