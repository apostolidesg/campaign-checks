<script setup>
import { RouterLink } from 'vue-router'
import { PATH } from '../constants/routes.js'
</script>

<template>
  <main class="page">
    <h1>Στοιχεία και απόρρητο</h1>
    <RouterLink :to="PATH.LANDING">Αρχική</RouterLink>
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
