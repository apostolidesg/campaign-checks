<script setup>
import ExampleTable from '../components/ExampleTable.vue'
import LandingHero from '../components/LandingHero.vue'
import SiteLayout from '../components/SiteLayout.vue'
import { LANGUAGE } from '../constants/languages.js'
import { LANDING_TEXT } from '../constants/landingText.js'
import { PATH } from '../constants/routes.js'
import { exampleRows } from '../model/exampleRows.js'

const rows = exampleRows(LANGUAGE.EL)
</script>

<template>
  <SiteLayout>
    <LandingHero
      :title="LANDING_TEXT.title"
      :description="LANDING_TEXT.description"
      :start-label="LANDING_TEXT.start"
      :start-to="PATH.TOOL"
      :note="LANDING_TEXT.note"
    >
      <ExampleTable :rows="rows" :caption="LANDING_TEXT.caption" />
    </LandingHero>
  </SiteLayout>
</template>
