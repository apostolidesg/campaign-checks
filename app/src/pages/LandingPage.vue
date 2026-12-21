<script setup>
import { RouterLink } from 'vue-router'
import SiteLayout from '../components/SiteLayout.vue'
import { PATH } from '../constants/routes.js'
</script>

<template>
  <SiteLayout>
    <div class="page">
      <h1>Δες πώς πάνε οι καμπάνιες σου.</h1>
      <RouterLink :to="PATH.TOOL">Ξεκίνα</RouterLink>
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
