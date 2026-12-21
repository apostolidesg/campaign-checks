<script setup>
import { RouterLink } from 'vue-router'
import { PATH } from '../constants/routes.js'
import { SITE_NAME } from '../constants/site.js'
</script>

<template>
  <RouterLink :to="PATH.LANDING" class="site-name">{{ SITE_NAME }}</RouterLink>
</template>

<style scoped>
.site-name {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--ink);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.015em;
  text-decoration: none;
}
</style>
