<script setup>
import { RouterLink } from 'vue-router'
import { PATH } from '../constants/routes.js'
import { COMPANY_NAME, COMPANY_TOWN, CONTACT_EMAIL, MAIL_LINK, PRIVACY_LINK_TEXT } from '../constants/site.js'
</script>

<template>
  <footer class="site-footer">
    <p class="site-footer-group">
      <span>{{ COMPANY_NAME }}</span>
      <span>{{ COMPANY_TOWN }}</span>
    </p>
    <p class="site-footer-group">
      <RouterLink :to="PATH.PRIVACY" class="site-footer-link">{{ PRIVACY_LINK_TEXT }}</RouterLink>
      <a :href="MAIL_LINK" class="site-footer-link" lang="en">{{ CONTACT_EMAIL }}</a>
    </p>
  </footer>
</template>

<style scoped>
.site-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 32px;
  padding: 12px var(--site-pad, 32px) 20px;
  color: var(--ink-soft);
}

.site-footer-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 24px;
}

.site-footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.site-footer-link:hover {
  color: var(--ink);
  text-decoration-thickness: 2px;
}

@media (max-width: 560px) {
  .site-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
