<script setup>
import { RouterLink } from 'vue-router'
import SiteLayout from '../components/SiteLayout.vue'
import { PATH } from '../constants/routes.js'
</script>

<template>
  <SiteLayout>
    <div class="page">
      <h1>Η σελίδα δεν βρέθηκε</h1>
      <RouterLink :to="PATH.LANDING">Πήγαινε στην αρχική</RouterLink>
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
