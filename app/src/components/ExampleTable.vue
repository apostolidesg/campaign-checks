<script setup>
import { exampleColumns } from '../model/exampleRows.js'
import CheckMark from './CheckMark.vue'

defineProps({
  rows: { type: Array, required: true },
  caption: { type: String, required: true },
})

const CAPTION_ID = 'example-caption'

function checkClass(row) {
  return row.isOnTrack ? 'example-check example-check--yes' : 'example-check example-check--no'
}
</script>

<template>
  <figure class="example">
    <div class="example-scroll" role="region" :aria-labelledby="CAPTION_ID" tabindex="0">
      <table class="example-table" lang="en" :aria-labelledby="CAPTION_ID">
        <thead>
          <tr>
            <th v-for="column in exampleColumns" :key="column.key" scope="col">{{ column.header }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rowIndex) in rows" :key="row.name">
            <th scope="row" :lang="row.language">{{ row.name }}</th>
            <td v-for="(cell, cellIndex) in row.cells" :key="cell.key" :class="cell.isCheck ? checkClass(row) : undefined">
              <span class="example-cell" :style="{ '--row': rowIndex, '--cell': cellIndex }">
                <CheckMark v-if="cell.isCheck" :is-passed="row.isOnTrack" />
                {{ cell.text }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <figcaption :id="CAPTION_ID" class="example-caption">{{ caption }}</figcaption>
  </figure>
</template>
<style scoped>
.example {
  width: min(100%, 1040px);
  margin: 56px 0 0;
}

.example-scroll {
  overflow-x: auto;
  border-radius: var(--radius-panel);
  background: var(--surface);
  box-shadow: 0 26px 48px -30px var(--shade), 0 1px 3px var(--shade-soft);
}

.example-scroll:focus-visible {
  border-radius: var(--radius-panel);
}

.example-table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-size: 16px;
  text-align: center;
}

.example-table thead th {
  padding: 15px 16px;
  background: var(--well);
  color: var(--ink-soft);
  font-weight: 700;
  white-space: nowrap;
}

.example-table thead th:first-child,
.example-table tbody th {
  text-align: left;
}

.example-table tbody th,
.example-table tbody td {
  padding: 15px 16px;
  border-top: 1px solid var(--line);
  white-space: nowrap;
}

.example-table tbody th {
  font-weight: 700;
}

.example-cell {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.example-check {
  font-weight: 800;
}

.example-check--yes {
  color: var(--right);
}

.example-check--no {
  color: var(--wrong);
}

.example-caption {
  margin-top: 16px;
  color: var(--ink-soft);
}

@media (prefers-reduced-motion: no-preference) {
  .example-cell {
    animation: land 520ms var(--ease-out) both;
    animation-delay: calc(var(--row) * 130ms + var(--cell) * 70ms + 260ms);
  }
}

@keyframes land {
  from {
    opacity: 0;
    transform: translateY(7px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
