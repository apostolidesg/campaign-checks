<script setup>
import { useToolTexts } from '../composables/useToolTexts.js'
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

const { texts: t } = useToolTexts()
</script>

<template>
  <div class="settings">
    <PageHeader :title="t.settings.title" :description="t.settings.description" />

    <section class="card" aria-labelledby="pause-title">
      <h2 id="pause-title" class="card-title">{{ t.settings.pauseTitle }}</h2>
      <PauseSetting :days="pauseDays" @change="emit('pause', $event)" />
      <p class="card-note">{{ t.settings.pauseNote }}</p>
    </section>

    <section class="card" aria-labelledby="storage-title">
      <h2 id="storage-title" class="card-title">{{ t.settings.storageTitle }}</h2>
      <p v-if="isKept || report === null" class="card-text">
        {{ t.settings.kept }}
      </p>
      <p v-else-if="isStorageFull" class="card-text card-text--wrong">
        {{ t.settings.full }}
      </p>
      <p v-else class="card-text card-text--wrong">
        {{ t.settings.refused }}
      </p>
    </section>

    <section class="card danger-zone" aria-labelledby="danger-title">
      <h2 id="danger-title" class="card-title">{{ t.settings.dangerTitle }}</h2>
      <template v-if="report">
        <p class="card-text">{{ t.settings.dangerText }}</p>
        <div class="danger-action">
          <StartOver
            :file-name="report.fileName"
            :period="report.period"
            @confirm="emit('clear')"
            @download="emit('download')"
          />
        </div>
      </template>
      <p v-else class="card-text">{{ t.settings.nothing }}</p>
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
