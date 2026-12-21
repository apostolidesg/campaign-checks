<script setup>
import { RouterLink } from 'vue-router'
import SiteLayout from '../components/SiteLayout.vue'
import { useTexts } from '../composables/useTexts.js'
import { PAGE } from '../constants/routes.js'

const { texts, pathTo } = useTexts()
</script>

<template>
  <SiteLayout>
    <div class="page">
      <h1>{{ texts.privacy.title }}</h1>
      <RouterLink :to="pathTo(PAGE.LANDING)">{{ texts.privacy.home }}</RouterLink>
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
