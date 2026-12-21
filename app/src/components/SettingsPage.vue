<script setup>
import PageHeader from './PageHeader.vue'
import PauseSetting from './PauseSetting.vue'
import StartOver from './StartOver.vue'

defineProps({
  report: { type: Object, default: null },
  isKept: { type: Boolean, default: false },
  isStorageFull: { type: Boolean, default: false },
  pauseDays: { type: Number, required: true },
})
const emit = defineEmits(['pause', 'clear', 'download'])
</script>

<template>
  <div class="settings">
    <PageHeader title="Ρυθμίσεις" description="Πώς μετράει η σελίδα και τι κρατάει." />

    <section class="card" aria-labelledby="pause-title">
      <h2 id="pause-title" class="card-title">Παύσεις</h2>
      <PauseSetting :days="pauseDays" @change="emit('pause', $event)" />
      <p class="card-note">Ισχύει για report ανά μέρα.</p>
    </section>

    <section class="card" aria-labelledby="storage-title">
      <h2 id="storage-title" class="card-title">Πού κρατιούνται τα δεδομένα</h2>
      <p v-if="isKept || report === null" class="card-text">
        Το report και όσα γράφεις μένουν μόνο σε αυτόν τον browser, σε αυτόν τον υπολογιστή. Δεν πάνε σε κανέναν server
        και δεν τα βλέπει άλλος. Αν καθαρίσεις τα δεδομένα του browser, χάνονται· το Excel είναι το αντίγραφό σου.
      </p>
      <p v-else-if="isStorageFull" class="card-text card-text--wrong">
        Η μνήμη του browser γέμισε, οπότε οι τελευταίες αλλαγές δεν κρατήθηκαν. Κατέβασε το Excel πριν κλείσεις τη σελίδα.
      </p>
      <p v-else class="card-text card-text--wrong">
        Αυτός ο browser δεν αφήνει τη σελίδα να κρατήσει τίποτα: αν την κλείσεις ή την ανανεώσεις, το report και όσα
        έγραψες χάνονται. Κατέβασε το Excel πριν φύγεις.
      </p>
    </section>

    <section class="card danger-zone" aria-labelledby="danger-title">
      <h2 id="danger-title" class="card-title">Διαγραφή δεδομένων</h2>
      <template v-if="report">
        <p class="card-text">Σβήνει το report και ό,τι έγραψες, για να ξεκινήσεις με καινούργιο.</p>
        <div class="danger-action">
          <StartOver
            :file-name="report.fileName"
            :period="report.period"
            @confirm="emit('clear')"
            @download="emit('download')"
          />
        </div>
      </template>
      <p v-else class="card-text">Δεν υπάρχει τίποτα για σβήσιμο.</p>
    </section>
  </div>
</template>

<style scoped>
.settings {
  display: grid;
  gap: 16px;
  max-width: 760px;
}

.settings > .page-head {
  margin-bottom: 0;
}

.card-title {
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 700;
}

.card-text,
.card-note {
  color: var(--ink-soft);
}

.card-note {
  font-size: 14px;
}

.card-text--wrong {
  color: var(--wrong);
}

.settings :deep(.pause-setting) {
  margin-bottom: 0;
}

.danger-zone {
  margin-top: 16px;
  border-color: var(--wrong);
}

.danger-action {
  margin-top: 14px;
}
</style>
