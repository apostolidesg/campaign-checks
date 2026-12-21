<script setup>
import { RouterLink } from 'vue-router'
import { LANGUAGE, LANGUAGES } from '../constants/languages.js'
import { LANGUAGE_NAV_LABEL } from '../constants/site.js'

defineProps({
  language: { type: String, default: LANGUAGE.EL },
})
</script>

<template>
  <nav class="language-pills" :aria-label="LANGUAGE_NAV_LABEL">
    <RouterLink
      v-for="item in LANGUAGES"
      :key="item.code"
      :to="item.home"
      class="language-pill"
      :class="{ 'language-pill--active': item.code === language }"
      :lang="item.code"
      :hreflang="item.code"
      :aria-current="item.code === language ? 'true' : undefined"
    >
      <span class="language-pill-shape" aria-hidden="true">{{ item.short }}</span>
      <span class="visually-hidden">{{ item.name }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.language-pills {
  display: flex;
  gap: 6px;
}

.language-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 44px;
  border-radius: 999px;
  color: var(--ink);
  text-decoration: none;
}

.language-pill-shape {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  height: 34px;
  padding: 0 14px;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  font-weight: 700;
  line-height: 1;
  transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out);
}

.language-pill:hover .language-pill-shape {
  background: var(--surface);
}

.language-pill--active .language-pill-shape,
.language-pill--active:hover .language-pill-shape {
  background: var(--ink);
  color: var(--surface);
}
</style>
