<script setup>
import PageHeader from './PageHeader.vue'

defineProps({
  pauseDays: { type: Number, required: true },
})
</script>

<template>
  <div class="help">
    <PageHeader title="Πώς δουλεύει" description="Οι κανόνες πίσω από τους αριθμούς και τα χρώματα." />

    <section class="card" aria-labelledby="help-orange">
      <h2 id="help-orange" class="help-title">Πορτοκαλί κελί</h2>
      <p>
        Το Target % ή το Cost % είναι κάτω από το μισό ή πάνω από το διπλάσιο του Days %. Συνήθως σημαίνει ότι το σύνολο
        δίπλα του γράφτηκε λάθος. Έλεγξέ το.
      </p>
    </section>

    <section class="card" aria-labelledby="help-checks">
      <h2 id="help-checks" class="help-title">Οι δύο έλεγχοι</h2>
      <p>
        <strong>Cost% / DAYS %</strong> είναι TRUE όταν το Cost % είναι τουλάχιστον το 90% του Days %: το budget ξοδεύεται
        στον ρυθμό των ημερών. <strong>COST% / TARGET %</strong> είναι TRUE όταν το Target % δεν μένει πίσω από το Cost %:
        ο στόχος προχωρά όσο και το κόστος.
      </p>
    </section>

    <section class="card" aria-labelledby="help-kpi">
      <h2 id="help-kpi" class="help-title">KPI</h2>
      <p>
        Κάθε KPI έχει δική του γραμμή, με δικό του Total Target. Η πρώτη μπαίνει από τον τύπο της καμπάνιας: Views στα
        Video, Impressions στα Display, Clicks στα υπόλοιπα. Με «+ KPI» προσθέτεις γραμμή και με × την κρύβεις· οι
        κρυμμένες δεν βγαίνουν στο Excel. Το Total Cost είναι ένα για όλη την καμπάνια.
      </p>
    </section>

    <section class="card" aria-labelledby="help-dates">
      <h2 id="help-dates" class="help-title">Ημερομηνίες και παύσεις</h2>
      <p>
        Με report ανά μέρα, η αρχή είναι η πρώτη μέρα με κίνηση και το τέλος η τελευταία. Αν η καμπάνια τρέχει ακόμα στο
        τέλος του report, το τέλος είναι 31/12. Από {{ pauseDays }} μέρες στη σειρά χωρίς κίνηση και πάνω είναι παύση και
        δεν μετράνε στις μέρες· τον αριθμό τον αλλάζεις στη Φόρτωση report. Με report ανά μήνα ισχύουν τα ίδια, με
        ολόκληρους μήνες.
      </p>
    </section>

    <section class="card" aria-labelledby="help-keep">
      <h2 id="help-keep" class="help-title">Τι κρατιέται και το Excel</h2>
      <p>
        Το report και όσα γράφεις κρατιούνται σε αυτόν τον browser και δεν φεύγουν από αυτόν τον υπολογιστή. Το «Ξεκίνα
        από την αρχή», κάτω αριστερά, τα σβήνει όλα. Το «Κατέβασε το Excel» βγάζει ένα αρχείο με ένα φύλλο για κάθε
        καρτέλα, με τις τιμές όπως είναι τώρα.
      </p>
    </section>
  </div>
</template>

<style scoped>
.help {
  display: grid;
  gap: 16px;
  max-width: 760px;
}

.help > .page-head {
  margin-bottom: 0;
}

.help-title {
  margin-bottom: 6px;
  font-size: 15px;
  font-weight: 700;
}

.help p {
  color: var(--ink-soft);
}
</style>
