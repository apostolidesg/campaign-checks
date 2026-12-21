<script setup>
import { LANGUAGE } from '../constants/languages.js'
import { MAIN_ID } from '../constants/site.js'
import LanguagePills from './LanguagePills.vue'
import SiteFooter from './SiteFooter.vue'
import SiteName from './SiteName.vue'
import SkipLink from './SkipLink.vue'

defineProps({
  language: { type: String, default: LANGUAGE.EL },
})
</script>

<template>
  <div class="site">
    <SkipLink />
    <header class="site-top">
      <SiteName />
      <LanguagePills :language="language" />
    </header>
    <main :id="MAIN_ID" class="site-main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.site {
  --site-pad: clamp(20px, 4.4vw, 64px);

  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.site-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px var(--site-pad);
}

.site-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 24px var(--site-pad) 56px;
  outline: none;
}
</style>
