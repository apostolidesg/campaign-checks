<script setup>
import { computed, ref } from 'vue'
import { COLUMNS, PLAN_KEY } from '../constants/columns.js'
import { formatCell } from '../util/format.js'
import KpiSelect from './KpiSelect.vue'
import NumberInput from './NumberInput.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  panelId: { type: String, required: true },
  labelledBy: { type: String, required: true },
})
const emit = defineEmits(['typed'])

const wrongText = ref('')

const headCells = COLUMNS.map((column) => ({
  key: column.key,
  header: column.header,
  classes: {
    'cell--plan': column.key === PLAN_KEY,
    'cell--group-start': column.startsGroup,
    'head-cell--long': column.hasLongHeader,
  },
}))

const bodyRows = computed(() =>
  props.rows.map((row) => ({
    plan: row.plan,
    cells: COLUMNS.map((column) => {
      const isWarning = row.warnings.includes(column.key)
      return {
        key: column.key,
        kind: column.kind,
        value: row[column.key],
        text: formatCell(row[column.key], column.kind),
        inputLabel: `${column.header}, ${row.plan}`,
        isPlan: column.key === PLAN_KEY,
        isTyped: Boolean(column.typed),
        choices: column.choices ?? null,
        isWarning,
        classes: { 'cell--group-start': column.startsGroup, 'cell--warning': isWarning },
      }
    }),
  })),
)
</script>

<template>
  <div :id="panelId" class="table-frame" role="tabpanel" :aria-labelledby="labelledBy" tabindex="0">
    <table class="campaign-table">
      <thead>
        <tr>
          <th v-for="head in headCells" :key="head.key" scope="col" class="head-cell" :class="head.classes">
            {{ head.header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in bodyRows" :key="row.plan" class="campaign-row">
          <template v-for="cell in row.cells" :key="cell.key">
            <th v-if="cell.isPlan" scope="row" class="cell cell--plan">{{ cell.text }}</th>
            <td v-else class="cell" :class="cell.classes">
              <NumberInput
                v-if="cell.isTyped"
                :value="cell.value"
                :kind="cell.kind"
                :label="cell.inputLabel"
                @change="emit('typed', { campaign: row.plan, key: cell.key, value: $event })"
                @wrong="wrongText = $event"
              />
              <KpiSelect
                v-else-if="cell.choices"
                :value="cell.value"
                :choices="cell.choices"
                :label="cell.inputLabel"
                @change="emit('typed', { campaign: row.plan, key: cell.key, value: $event })"
              />
              <template v-else>{{ cell.text }}</template>
              <span v-if="cell.isWarning" class="visually-hidden">Απέχει πολύ από το Days %</span>
            </td>
          </template>
        </tr>
      </tbody>
    </table>
  </div>
  <p v-if="wrongText" class="table-error" role="alert">
    Το «{{ wrongText }}» δεν είναι αριθμός. Γράψε το σαν 5500 ή 5.500,50.
  </p>
</template>

<style scoped>
.table-frame {
  position: relative;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);
  background: var(--surface);
}

.campaign-table {
  min-width: 100%;
  border-spacing: 0;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  white-space: nowrap;
}

.head-cell {
  min-width: 60px;
  padding: 12px 10px 10px;
  border-bottom: 1px solid var(--line-strong);
  background: var(--well);
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
  text-wrap: balance;
  vertical-align: bottom;
  white-space: normal;
}

.head-cell--long {
  min-width: 92px;
}

.cell {
  padding: 10px;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
  font-weight: 400;
  transition: background-color 140ms var(--ease-out);
}

.campaign-row:last-child .cell {
  border-bottom-width: 0;
}

.campaign-row:hover .cell:not(.cell--warning) {
  background: var(--well);
}

.cell--group-start {
  border-left: 1px solid var(--line);
}

.cell--plan {
  position: sticky;
  left: 0;
  z-index: 1;
  border-right: 1px solid var(--line);
  font-weight: 600;
  text-align: left;
}

.cell--warning {
  background: var(--mark);
  animation: mark-in 520ms var(--ease-out);
}

.cell--warning .number-input {
  border-color: var(--ink-soft);
}

.table-error {
  margin-top: 12px;
  color: var(--wrong);
  font-weight: 500;
}

@keyframes mark-in {
  from {
    background: var(--surface);
  }
}

@media (max-width: 640px) {
  .cell--plan {
    min-width: 148px;
    max-width: 168px;
    white-space: normal;
  }
}
</style>
