<script setup>
import { computed, reactive } from 'vue'
import { useToolTexts } from '../composables/useToolTexts.js'
import { campaignGroups } from '../model/pacing.js'
import { fillText } from '../util/fillText.js'
import { formatCell } from '../util/format.js'
import CheckMark from './CheckMark.vue'
import NumberInput from './NumberInput.vue'
import PacingBar from './PacingBar.vue'
import StatusLozenge from './StatusLozenge.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  panelId: { type: String, required: true },
  labelledBy: { type: String, required: true },
})
const emit = defineEmits(['typed', 'add-kpi', 'hide-kpi'])

const { texts: t } = useToolTexts()
const closed = reactive(new Set())

const groups = computed(() =>
  campaignGroups(props.rows).map((group, index) => ({
    ...group,
    rowIds: group.kpis.map((kpi, kpiIndex) => `${props.panelId}-campaign-${index}-kpi-${kpiIndex}`),
    isOpen: !closed.has(group.campaign),
    period: [formatCell(group.start, 'date'), formatCell(group.end, 'date')].filter(Boolean).join(' – '),
    daysText: typeof group.daysLeft === 'number' && group.daysLeft > 0 ? fillText(t.value.pacing.daysLeft, { days: group.daysLeft }) : group.status,
  })),
)

const isAllOpen = computed(() => closed.size === 0)

function toggle(campaign) {
  if (closed.has(campaign)) closed.delete(campaign)
  else closed.add(campaign)
}

function toggleAll() {
  if (isAllOpen.value) groups.value.forEach((group) => closed.add(group.campaign))
  else closed.clear()
}

function addChosen(event, campaign) {
  const kpi = event.target.value
  event.target.value = ''
  if (kpi) emit('add-kpi', { campaign, kpi })
}
</script>

<template>
  <div :id="panelId" class="pacing-panel" role="tabpanel" :aria-labelledby="labelledBy">
    <div class="pacing-toolbar">
      <p class="pacing-legend">
        <span class="legend-mark" aria-hidden="true"></span>
        {{ t.pacing.legend }}
      </p>
      <button type="button" class="quiet-button" @click="toggleAll">
        {{ isAllOpen ? t.pacing.closeAll : t.pacing.openAll }}
      </button>
    </div>

    <div class="pacing-frame" tabindex="0" role="region" :aria-labelledby="labelledBy">
      <table class="pacing-table">
        <thead>
          <tr>
            <th scope="col" class="head head--name">{{ t.pacing.heads.name }}</th>
            <th scope="col" class="head">{{ t.pacing.heads.period }}</th>
            <th scope="col" class="head">{{ t.pacing.heads.total }}</th>
            <th scope="col" class="head">{{ t.pacing.heads.toDate }}</th>
            <th scope="col" class="head head--progress">{{ t.pacing.heads.progress }}</th>
            <th scope="col" class="head">{{ t.pacing.heads.left }}</th>
            <th scope="col" class="head">{{ t.pacing.heads.status }}</th>
          </tr>
        </thead>
        <tbody v-for="group in groups" :key="group.campaign" class="campaign">
          <tr class="campaign-row">
            <th scope="row" class="cell cell--name">
              <button
                type="button"
                class="disclosure"
                :aria-expanded="group.isOpen"
                :aria-controls="group.rowIds.join(' ')"
                @click="toggle(group.campaign)"
              >
                <svg class="chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                  <path d="M6 3.5l4.5 4.5L6 12.5" />
                </svg>
                <span class="campaign-name">{{ group.plan }}</span>
              </button>
              <span class="campaign-meta">
                Budget · {{ group.kpis.length }} KPI
                <select
                  v-if="group.kpisToAdd.length"
                  class="add-kpi"
                  :aria-label="fillText(t.pacing.addKpi, { plan: group.plan })"
                  @change="addChosen($event, group.campaign)"
                >
                  <option value="">+ KPI</option>
                  <option v-for="choice in group.kpisToAdd" :key="choice" :value="choice">{{ choice }}</option>
                </select>
              </span>
            </th>
            <td class="cell">
              <span class="period">{{ group.period }}</span>
              <PacingBar :value="group.daysPercent" :label="t.pacing.days" />
              <span class="period-note">{{ group.daysText }}</span>
            </td>
            <td class="cell">
              <NumberInput
                :value="group.totalCost"
                kind="money"
                :placeholder="t.pacing.budgetPlaceholder"
                :label="`Total Cost, ${group.plan}`"
                @change="emit('typed', { campaign: group.campaign, kpi: group.kpis[0].kpi, key: 'totalCost', value: $event })"
              />
            </td>
            <td class="cell cell--number">{{ formatCell(group.costUtd, 'money') }}</td>
            <td class="cell">
              <PacingBar :value="group.costPercent" :expected="group.daysPercent" :is-off="group.isCostOff" :label="t.pacing.cost" />
            </td>
            <td class="cell cell--number" :class="{ 'cell--negative': group.budgetLeft < 0 }">
              {{ formatCell(group.budgetLeft, 'money') }}
              <span v-if="group.dailyLeftSpend !== null" class="per-day">{{ fillText(t.pacing.perDay, { amount: formatCell(group.dailyLeftSpend, 'money') }) }}</span>
            </td>
            <td class="cell"><StatusLozenge :status="group.pace" :rule="t.pacing.paceRule" /></td>
          </tr>

          <template v-if="group.isOpen">
            <tr v-for="(kpi, kpiIndex) in group.kpis" :id="group.rowIds[kpiIndex]" :key="kpi.rowKey" class="kpi-row">
              <th scope="row" class="cell cell--name cell--kpi">
                <span class="kpi-label">{{ kpi.kpi }}</span>
                <button
                  v-if="kpi.canHide"
                  type="button"
                  class="icon-button"
                  :aria-label="fillText(t.pacing.hideKpi, { kpi: kpi.kpi, plan: group.plan })"
                  :title="fillText(t.pacing.hideKpiShort, { kpi: kpi.kpi })"
                  @click="emit('hide-kpi', { campaign: group.campaign, kpi: kpi.kpi })"
                >
                  <CheckMark :is-passed="false" />
                </button>
              </th>
              <td class="cell"></td>
              <td class="cell">
                <NumberInput
                  :value="kpi.totalTarget"
                  kind="whole"
                  :placeholder="fillText(t.pacing.targetPlaceholder, { kpi: kpi.kpi.toLowerCase() })"
                  :label="`Total Target, ${group.plan}, ${kpi.kpi}`"
                  @change="emit('typed', { campaign: group.campaign, kpi: kpi.kpi, key: 'totalTarget', value: $event })"
                />
              </td>
              <td class="cell cell--number">{{ formatCell(kpi.targetUtd, 'whole') }}</td>
              <td class="cell">
                <PacingBar :value="kpi.targetPercent" :expected="group.daysPercent" :is-off="kpi.isTargetOff" :label="kpi.kpi" />
              </td>
              <td class="cell"></td>
              <td class="cell"><StatusLozenge :status="kpi.result" :rule="t.pacing.resultRule" /></td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.pacing-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 8px;
}

.pacing-legend {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-soft);
  font-size: 14px;
}

.legend-mark {
  width: 2px;
  height: 14px;
  background: var(--ink);
}

.quiet-button {
  padding: 4px 10px;
  border: 0;
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--ink-soft);
  font-weight: 600;
  cursor: pointer;
}

.quiet-button:hover {
  color: var(--ink);
  background: var(--line);
}

.pacing-frame {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);
  background: var(--surface);
}

.pacing-table {
  width: 100%;
  border-spacing: 0;
  font-size: 14px;
  line-height: 20px;
}

.head {
  padding: 12px 8px;
  border-bottom: 1px solid var(--line-strong);
  background: var(--well);
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}

.head--name {
  text-align: left;
}

.cell {
  padding: 10px 8px;
  text-align: center;
  vertical-align: middle;
  white-space: nowrap;
}

.cell--name {
  min-width: 160px;
  max-width: 240px;
  text-align: left;
  font-weight: 400;
  white-space: normal;
}

.pacing-table :deep(.number-input) {
  width: 100px;
}

.cell--number {
  font-variant-numeric: tabular-nums;
}

.cell--negative {
  color: var(--wrong);
  font-weight: 600;
}

.campaign + .campaign .campaign-row .cell {
  border-top: 1px solid var(--line-strong);
}

.campaign-row .cell {
  background: var(--surface);
}

.kpi-row .cell {
  border-top: 1px dashed var(--line);
  background: var(--well);
}

.disclosure {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 4px 2px 0;
  border: 0;
  background: transparent;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.chevron {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 200ms var(--ease-out);
}

.disclosure[aria-expanded='true'] .chevron {
  transform: rotate(90deg);
}

.campaign-meta {
  display: block;
  margin-left: 22px;
  color: var(--ink-soft);
  font-size: 13px;
}

.period {
  display: block;
  margin-bottom: 4px;
}

.period-note,
.per-day {
  display: block;
  margin-top: 2px;
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 400;
}

.cell--kpi {
  padding-left: 36px;
}

.kpi-label {
  font-weight: 600;
}

.icon-button {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-left: 6px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--ink-soft);
  vertical-align: middle;
  cursor: pointer;
}

.icon-button:hover {
  border-color: var(--line-strong);
  color: var(--ink);
}

.add-kpi {
  margin-left: 6px;
  padding: 0 6px;
  border: 1px dashed var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 13px;
  cursor: pointer;
}

.add-kpi:hover {
  border-color: var(--ink);
  color: var(--ink);
}
</style>
