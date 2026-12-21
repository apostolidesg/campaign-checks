<script setup>
import { RouterLink } from 'vue-router'
import MixedText from '../components/MixedText.vue'
import SiteLayout from '../components/SiteLayout.vue'
import { useTexts } from '../composables/useTexts.js'
import { PAGE } from '../constants/routes.js'
import { MAIL_LINK } from '../constants/site.js'

const EMAIL_ROW = 'email'

const { texts, pathTo } = useTexts()
</script>

<template>
  <SiteLayout>
    <article class="privacy">
      <h1 class="privacy-title">{{ texts.privacy.title }}</h1>
      <p class="privacy-lead"><MixedText :parts="texts.privacy.lead" /></p>

      <section class="privacy-company" aria-labelledby="privacy-company">
        <h2 id="privacy-company" class="privacy-heading"><MixedText :parts="texts.privacy.company.title" /></h2>
        <dl class="privacy-facts">
          <div v-for="(row, key) in texts.privacy.company.rows" :key="key" class="privacy-fact">
            <dt><MixedText :parts="row.label" /></dt>
            <dd>
              <a v-if="key === EMAIL_ROW" :href="MAIL_LINK" class="privacy-link"><MixedText :parts="row.value" /></a>
              <MixedText v-else :parts="row.value" />
            </dd>
          </div>
        </dl>
      </section>

      <section
        v-for="(section, key) in texts.privacy.sections"
        :key="key"
        class="privacy-section"
        :aria-labelledby="`privacy-${key}`"
      >
        <h2 :id="`privacy-${key}`" class="privacy-heading"><MixedText :parts="section.title" /></h2>
        <p v-for="(paragraph, paragraphKey) in section.paragraphs" :key="paragraphKey" class="privacy-paragraph">
          <MixedText :parts="paragraph" />
        </p>
      </section>

      <p class="privacy-updated">{{ texts.privacy.updated }}</p>
      <RouterLink :to="pathTo(PAGE.LANDING)" class="privacy-link privacy-home">{{ texts.privacy.home }}</RouterLink>
    </article>
  </SiteLayout>
</template>

<style scoped>
.privacy {
  width: 100%;
  max-width: 62ch;
  margin: 0 auto;
  padding-top: 16px;
  font-size: 18px;
  line-height: 1.6;
}

.privacy-title {
  font-size: clamp(34px, 3.8vw, 48px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.privacy-lead {
  margin-top: 20px;
  color: var(--ink-soft);
  font-size: 20px;
  line-height: 1.55;
  text-wrap: pretty;
}

.privacy-heading {
  font-size: 23px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.privacy-company {
  margin-top: 40px;
  padding: 24px 28px;
  border-radius: var(--radius-panel);
  background: var(--surface);
  box-shadow: 0 1px 3px var(--shade-soft);
}

.privacy-facts {
  display: grid;
  margin: 16px 0 0;
}

.privacy-fact {
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 2fr;
  gap: 4px 24px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
}

.privacy-fact:first-child {
  border-top: 0;
}

.privacy-fact dt {
  color: var(--ink-soft);
}

.privacy-fact dd {
  margin: 0;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.privacy-section {
  margin-top: 40px;
}

.privacy-paragraph {
  margin-top: 12px;
  text-wrap: pretty;
}

.privacy-link {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.privacy-link:hover {
  color: var(--accent-hover);
  text-decoration-thickness: 2px;
}

.privacy-updated {
  margin-top: 48px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
  font-size: 16px;
}

.privacy-home {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 8px;
  font-weight: 700;
}

@media (max-width: 560px) {
  .privacy-company {
    padding: 20px;
  }

  .privacy-fact {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
