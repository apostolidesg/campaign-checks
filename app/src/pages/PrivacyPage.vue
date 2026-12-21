<script setup>
import { RouterLink } from 'vue-router'
import SiteLayout from '../components/SiteLayout.vue'
import { PATH } from '../constants/routes.js'
</script>

<template>
  <SiteLayout>
    <div class="page">
      <h1>Στοιχεία και απόρρητο</h1>
      <RouterLink :to="PATH.LANDING">Αρχική</RouterLink>
    </div>
  </SiteLayout>
</template>

<style scoped>
.page {
  display: grid;
  gap: 16px;
  justify-items: start;
}
</style>
