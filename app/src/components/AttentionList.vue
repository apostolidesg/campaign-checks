<script setup>
import { computed, ref } from 'vue'
import CheckMark from './CheckMark.vue'

const props = defineProps({
  attention: { type: Object, required: true },
  year: { type: String, required: true },
})
const emit = defineEmits(['open-tables'])

const chosenKey = ref(null)

const shownItems = computed(() =>
  chosenKey.value === null
    ? props.attention.items
    : props.attention.items.filter((item) => item.reasons.some((reason) => reason.key === chosenKey.value)),
)

function choose(key) {
  chosenKey.value = chosenKey.value === key ? null : key
}
</script>

<template>
  <section class="card attention" aria-labelledby="attention-title">
    <h2 id="attention-title" class="attention-title">Θέλουν προσοχή στο {{ year }}</h2>

    <dl class="totals">
      <div class="total">
        <dt>Τρέχουν</dt>
        <dd class="total-value">{{ attention.runningCount }}</dd>
      </div>
      <div class="total">
        <dt>Θέλουν προσοχή</dt>
        <dd class="total-value">{{ attention.items.length }}</dd>
      </div>
    </dl>

    <p v-if="attention.runningCount === 0" class="calm">Καμία καμπάνια δεν τρέχει στο {{ year }}.</p>
    <p v-else-if="attention.items.length === 0" class="calm calm--fine">
      <CheckMark :is-passed="true" />
      Όλες οι καμπάνιες που τρέχουν είναι εντάξει.
    </p>

    <template v-else>
      <div class="filters" role="group" aria-label="Δείξε μόνο">
        <button
          v-for="reason in attention.counts"
          :key="reason.key"
          type="button"
          class="filter"
          :class="{ 'filter--missing': reason.isMissing }"
          :aria-pressed="chosenKey === reason.key ? 'true' : 'false'"
          @click="choose(reason.key)"
        >
          {{ reason.label }}
          <span class="filter-count">{{ reason.count }}</span>
        </button>
      </div>

      <ul class="items" aria-live="polite">
        <li v-for="item in shownItems" :key="item.campaign" class="item">
          <div class="item-body">
            <p class="item-name">{{ item.plan }}</p>
            <ul class="reasons">
              <li
                v-for="reason in item.reasons"
                :key="reason.key"
                class="reason"
                :class="reason.isMissing ? 'reason--missing' : 'reason--failed'"
              >
                <CheckMark v-if="!reason.isMissing" :is-passed="false" />
                {{ reason.label }}<template v-if="reason.kpis">: {{ reason.kpis.join(', ') }}</template>
              </li>
            </ul>
          </div>
          <button
            type="button"
            class="item-link"
            :aria-label="`Δες την ${item.plan} στους Πίνακες`"
            @click="emit('open-tables')"
          >
            Δες στους Πίνακες
          </button>
        </li>
      </ul>
    </template>
  </section>
</template>

<style scoped>
.attention-title {
  font-size: 17px;
  font-weight: 700;
}

.totals {
  display: flex;
  gap: 32px;
  margin: 12px 0 16px;
}

.total {
  display: grid;
  gap: 2px;
  color: var(--ink-soft);
  font-size: 14px;
}

.total-value {
  margin: 0;
  color: var(--ink);
  font-size: 28px;
  font-weight: 700;
  line-height: 32px;
  font-variant-numeric: tabular-nums;
}

.calm {
  color: var(--ink-soft);
}

.calm--fine {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--right);
  font-weight: 600;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.filter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid var(--wrong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--wrong);
  font-weight: 600;
  cursor: pointer;
}

.filter--missing {
  border-color: var(--line-strong);
  color: var(--ink-soft);
}

.filter[aria-pressed='true'] {
  background: var(--wrong);
  color: var(--surface);
}

.filter--missing[aria-pressed='true'] {
  background: var(--ink-soft);
  border-color: var(--ink-soft);
}

.filter-count {
  font-variant-numeric: tabular-nums;
}

.items {
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 12px 0;
  border-top: 1px solid var(--line);
}

.item-name {
  font-weight: 600;
}

.reasons {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.reason {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
}

.reason--failed {
  background: var(--wrong-soft);
  color: var(--wrong);
}

.reason--missing {
  background: var(--well);
  color: var(--ink-soft);
}

.item-link {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
  cursor: pointer;
}
</style>
