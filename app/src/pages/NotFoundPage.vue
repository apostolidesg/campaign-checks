<script setup>
import { RouterLink } from 'vue-router'
import SiteLayout from '../components/SiteLayout.vue'
import { useTexts } from '../composables/useTexts.js'
import { PAGE } from '../constants/routes.js'

const { texts, pathTo } = useTexts()
</script>

<template>
  <SiteLayout>
    <div class="not-found">
      <h1 class="not-found-title">{{ texts.notFound.title }}</h1>
      <p class="not-found-text">{{ texts.notFound.text }}</p>
      <RouterLink :to="pathTo(PAGE.LANDING)" class="not-found-home">{{ texts.notFound.home }}</RouterLink>
    </div>
  </SiteLayout>
</template>

<style scoped>
.not-found {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.not-found-title {
  font-size: clamp(32px, 3.6vw, 48px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.not-found-text {
  max-width: 32rem;
  margin-top: 16px;
  color: var(--ink-soft);
  font-size: 19px;
  line-height: 1.5;
  text-wrap: pretty;
}

.not-found-home {
  display: inline-flex;
  align-items: center;
  min-height: 52px;
  margin-top: 28px;
  padding: 0 26px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--surface);
  font-size: 18px;
  font-weight: 800;
  text-decoration: none;
  transition: background-color 160ms ease;
}

.not-found-home:hover {
  background: var(--accent-hover);
}

.not-found-home:focus-visible {
  border-radius: 999px;
  outline-offset: 4px;
}
</style>
