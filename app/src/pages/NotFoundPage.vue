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
      <h1>{{ texts.notFound.title }}</h1>
      <RouterLink :to="pathTo(PAGE.LANDING)">{{ texts.notFound.home }}</RouterLink>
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
