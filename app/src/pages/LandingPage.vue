<script setup>
import { computed } from 'vue'
import ExampleTable from '../components/ExampleTable.vue'
import LandingHero from '../components/LandingHero.vue'
import SiteLayout from '../components/SiteLayout.vue'
import { useTexts } from '../composables/useTexts.js'
import { PAGE } from '../constants/routes.js'
import { exampleRows } from '../model/exampleRows.js'

const { language, texts, pathTo } = useTexts()
const rows = computed(() => exampleRows(language.value))
</script>

<template>
  <SiteLayout>
    <LandingHero
      :title="texts.landing.title"
      :description="texts.landing.description"
      :start-label="texts.landing.start"
      :start-to="pathTo(PAGE.TOOL)"
      :note="texts.landing.note"
    >
      <ExampleTable :rows="rows" :caption="texts.landing.caption" />
    </LandingHero>
  </SiteLayout>
</template>
