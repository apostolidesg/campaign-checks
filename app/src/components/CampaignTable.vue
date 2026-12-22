<script setup>
import { computed, ref, useTemplateRef } from 'vue'
import { useScrollEdges } from '../composables/useScrollEdges.js'
import { useToolTexts } from '../composables/useToolTexts.js'
import { COLUMN_GROUPS, COLUMNS, KPI_KEY, PLAN_KEY, SHARED_WHEN_SAME_KEYS } from '../constants/columns.js'
import { TONE } from '../constants/tones.js'
import { cellTone } from '../model/cellTone.js'
import { tableLayout } from '../model/tableLayout.js'
import { fillText } from '../util/fillText.js'
import { formatCell } from '../util/format.js'
import CheckMark from './CheckMark.vue'
import KpiCell from './KpiCell.vue'
import NumberInput from './NumberInput.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  panelId: { type: String, required: true },
  labelledBy: { type: String, required: true },
})
const emit = defineEmits(['typed', 'add-kpi', 'hide-kpi'])

const { texts: t } = useToolTexts()
const wrongText = ref('')
const frame = useTemplateRef('frame')
const { hasMoreLeft, hasMoreRight, measure } = useScrollEdges(frame)

const layout = computed(() =>
  tableLayout(props.rows, {
    columns: COLUMNS,
    groups: COLUMN_GROUPS.map((group) => ({ ...group, label: t.value.table.groups[group.key] })),
    sharedKeys: SHARED_WHEN_SAME_KEYS,
    stickyKey: PLAN_KEY,
  }),
)

const groupCells = computed(() =>
  layout.value.groups.map((group, index) => ({
    ...group,
    classes: { 'cell--group-start': index > 0 && !layout.value.groups[index - 1].isSticky, 'cell--sticky': group.isSticky },
  })),
)

const headCells = computed(() =>
  layout.value.columns.map((column) => ({
    key: column.key,
    header: column.header,
    classes: {
      'cell--plan': column.key === PLAN_KEY,
      'cell--group-start': column.startsGroup,
      'head-cell--long': column.hasLongHeader,
    },
  })),
)

const bodyRows = computed(() =>
  props.rows.map((row) => ({
    rowKey: row.rowKey,
    campaign: row.campaign,
    kpi: row.kpi,
    canHide: row.canHide,
    kpisToAdd: row.kpisToAdd,
    classes: { 'campaign-row--continues': row.continuesBelow },
    plan: row.plan,
    cells: layout.value.columns.map((column) => {
      const isWarning = row.warnings.includes(column.key)
      const tone = cellTone(row[column.key], column.kind)
      return {
        key: column.key,
        kind: column.kind,
        value: row[column.key],
        text: formatCell(row[column.key], column.kind),
        inputLabel: `${column.header}, ${row.plan}, ${row.kpi}`,
        isPlan: column.key === PLAN_KEY,
        isTyped: Boolean(column.typed),
        isKpi: column.key === KPI_KEY,
        isWarning,
        isCheck: tone === TONE.PASSED || tone === TONE.FAILED,
        isPassed: tone === TONE.PASSED,
        classes: { 'cell--group-start': column.startsGroup, 'cell--warning': isWarning, [`cell--${tone}`]: tone !== null },
      }
    }),
  })),
)
</script>

<template>
  <div :id="panelId" class="sheet-panel" role="tabpanel" :aria-labelledby="labelledBy">
    <dl v-if="layout.shared.length" class="shared-facts">
      <div v-for="fact in layout.shared" :key="fact.key" class="shared-fact">
        <dt class="shared-fact-name">{{ fact.header }}</dt>
        <dd class="shared-fact-value">{{ fact.text }}</dd>
      </div>
    </dl>

    <div class="table-wrap" :class="{ 'table-wrap--more-right': hasMoreRight }">
      <div
        ref="frame"
        class="table-frame"
        :class="{ 'table-frame--scrolled': hasMoreLeft }"
        tabindex="0"
        role="region"
        :aria-labelledby="labelledBy"
        @scroll.passive="measure"
      >
        <table class="campaign-table">
          <thead>
            <tr class="group-row">
              <th
                v-for="group in groupCells"
                :key="group.key"
                :colspan="group.span"
                scope="colgroup"
                class="group-cell"
                :class="group.classes"
              >
                {{ group.label }}
              </th>
            </tr>
            <tr>
              <th v-for="head in headCells" :key="head.key" scope="col" class="head-cell" :class="head.classes">
                {{ head.header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in bodyRows" :key="row.rowKey" class="campaign-row" :class="row.classes">
              <template v-for="cell in row.cells" :key="cell.key">
                <th v-if="cell.isPlan" scope="row" class="cell cell--plan">{{ cell.text }}</th>
                <td v-else class="cell" :class="cell.classes">
                  <NumberInput
                    v-if="cell.isTyped"
                    :value="cell.value"
                    :kind="cell.kind"
                    :label="cell.inputLabel"
                    @change="emit('typed', { campaign: row.campaign, kpi: row.kpi, key: cell.key, value: $event })"
                    @wrong="wrongText = $event"
                  />
                  <KpiCell
                    v-else-if="cell.isKpi"
                    :kpi="cell.text"
                    :plan="row.plan"
                    :can-hide="row.canHide"
                    :kpis-to-add="row.kpisToAdd"
                    @hide="emit('hide-kpi', { campaign: row.campaign, kpi: row.kpi })"
                    @add="emit('add-kpi', { campaign: row.campaign, kpi: $event })"
                  />
                  <span v-else-if="cell.isCheck" class="check">
                    <CheckMark :is-passed="cell.isPassed" />
                    {{ cell.text }}
                  </span>
                  <template v-else>{{ cell.text }}</template>
                  <span v-if="cell.isWarning" class="visually-hidden">{{ t.table.farFromDays }}</span>
                </td>
              </template>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <p v-if="wrongText" class="table-error" role="alert">
    {{ fillText(t.table.notANumber, { text: wrongText }) }}
  </p>
</template>

<style scoped>
.shared-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  margin: 0 0 12px;
}

.shared-fact {
  display: flex;
  gap: 6px;
}

.shared-fact-name {
  color: var(--ink-soft);
}

.shared-fact-value {
  margin: 0;
  font-weight: 600;
}

.table-wrap {
  position: relative;
}

.table-wrap::after {
  content: '';
  position: absolute;
  top: 1px;
  right: 1px;
  bottom: 1px;
  width: 32px;
  border-radius: 0 var(--radius-panel) var(--radius-panel) 0;
  background: linear-gradient(to left, var(--shade-soft), transparent);
  opacity: 0;
  pointer-events: none;
  transition: opacity 200ms var(--ease-out);
}

.table-wrap--more-right::after {
  opacity: 1;
}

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

.group-cell {
  padding: 12px 10px 4px;
  background: var(--well);
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
  line-height: 16px;
}

.head-cell {
  min-width: 60px;
  padding: 6px 10px 10px;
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

.campaign-row--continues .cell {
  border-bottom-style: dashed;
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

.cell--plan,
.cell--sticky {
  position: sticky;
  left: 0;
  z-index: 1;
  border-right: 1px solid var(--line);
  font-weight: 600;
}

.table-frame--scrolled .cell--plan,
.table-frame--scrolled .cell--sticky {
  box-shadow: 10px 0 10px -8px var(--shade);
}

.cell--passed {
  color: var(--right);
  font-weight: 600;
}

.cell--failed,
.cell--negative {
  color: var(--wrong);
  font-weight: 600;
}

.check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  vertical-align: bottom;
}

.cell--warning {
  position: relative;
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

.cell--warning::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background: var(--ink-soft);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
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
