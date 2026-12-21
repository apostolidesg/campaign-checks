<script setup>
import { TOOL_NAME } from '../constants/sheet.js'
import FileButton from './FileButton.vue'

defineProps({
  rejectedFileName: { type: String, default: '' },
  isDraggingOver: { type: Boolean, default: false },
})
const emit = defineEmits(['file'])
</script>

<template>
  <section class="picker">
    <h1 class="picker-title">{{ TOOL_NAME }}</h1>
    <p class="picker-lead">
      Δώσε το Campaign report του Google Ads και δες πού βρίσκεται κάθε καμπάνια σε μέρες, clicks και κόστος.
    </p>

    <div class="drop-area" :class="{ 'drop-area--over': isDraggingOver }">
      <p class="drop-text">Σύρε εδώ το αρχείο .csv</p>
      <FileButton label="Διάλεξε αρχείο" is-primary @file="emit('file', $event)" />
    </div>

    <p v-if="rejectedFileName" class="picker-error" role="alert">
      Το «{{ rejectedFileName }}» δεν είναι Campaign report: δεν βρήκα καμπάνιες με στήλες Campaign και Clicks.
      Κατέβασε τον πίνακα των Campaigns, όχι το γράφημα.
    </p>

    <h2 class="steps-title">Πώς κατεβάζεις το report</h2>
    <ol class="steps">
      <li>Στο Google Ads άνοιξε τα Campaigns.</li>
      <li>Διάλεξε για περίοδο τη χρονιά που θέλεις, για παράδειγμα από 1 Ιανουαρίου ως σήμερα.</li>
      <li>Πάτα το Download του πίνακα και μετά More options.</li>
      <li>Στα Segments βάλε το Day.</li>
      <li>Διάλεξε .csv και πάτα Download.</li>
    </ol>
    <p class="steps-note">
      Έτσι η σελίδα βρίσκει μόνη της ποια μέρα ξεκίνησε και ποια σταμάτησε κάθε καμπάνια. Δουλεύουν ακόμα το report με
      Segment Month, με ακρίβεια μήνα, και το All time με Segment Year, που βάζει κάθε καμπάνια από 1/1 ως 31/12.
    </p>
  </section>
</template>

<style scoped>
.picker {
  max-width: 600px;
  margin: 0 auto;
  padding-top: 56px;
}

.picker-title {
  font-size: 38px;
  font-weight: 700;
  line-height: 44px;
  letter-spacing: -0.02em;
}

.picker-lead {
  margin-top: 12px;
  color: var(--ink-soft);
  font-size: 18px;
  line-height: 28px;
  text-wrap: pretty;
}

.drop-area {
  display: grid;
  justify-items: center;
  gap: 16px;
  margin-top: 32px;
  padding: 44px 24px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-panel);
  background: var(--surface);
  transition: background-color 180ms var(--ease-out), border-color 180ms var(--ease-out);
}

.drop-area--over {
  border-style: solid;
  border-color: var(--ink);
  background: var(--well);
}

.drop-text {
  font-size: 18px;
  font-weight: 600;
}

.picker-error {
  margin-top: 16px;
  color: var(--wrong);
  font-weight: 500;
}

.steps-title {
  margin-top: 44px;
  font-size: 16px;
  font-weight: 700;
}

.steps {
  margin-top: 8px;
  padding-left: 20px;
  color: var(--ink-soft);
}

.steps li + li {
  margin-top: 4px;
}

.steps-note {
  margin-top: 12px;
  color: var(--ink-soft);
  font-size: 15px;
}

@media (max-width: 640px) {
  .picker {
    padding-top: 16px;
  }

  .picker-title {
    font-size: 30px;
    line-height: 36px;
  }
}
</style>
