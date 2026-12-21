import { KPI_NAMES } from './kpis.js'

export const PLAN_KEY = 'plan'

export const COLUMN_GROUPS = [
  { key: 'campaign', label: 'Καμπάνια' },
  { key: 'time', label: 'Χρόνος' },
  { key: 'target', label: 'Στόχος' },
  { key: 'cost', label: 'Κόστος' },
  { key: 'checks', label: 'Έλεγχοι' },
]

export const SHARED_WHEN_SAME_KEYS = ['platform', 'type', 'country']

export const COLUMNS = [
  { key: 'platform', header: 'Platform', kind: 'text', group: 'campaign' },
  { key: 'type', header: 'Type', kind: 'text', group: 'campaign' },
  { key: 'country', header: 'Country', kind: 'text', group: 'campaign' },
  { key: PLAN_KEY, header: 'Plan', kind: 'text', group: 'campaign' },
  { key: 'kpi', header: 'KPI', kind: 'text', choices: KPI_NAMES, group: 'campaign' },
  { key: 'start', header: 'Start date', kind: 'date', group: 'time' },
  { key: 'end', header: 'End date', kind: 'date', group: 'time' },
  { key: 'totalDays', header: 'Total days', kind: 'whole', group: 'time' },
  { key: 'daysUtd', header: 'Days UTD', kind: 'whole', group: 'time' },
  { key: 'daysPercent', header: 'Days %', kind: 'percent', group: 'time' },
  { key: 'daysLeft', header: 'Days left', kind: 'whole', group: 'time' },
  { key: 'status', header: 'Status', kind: 'text', group: 'time' },
  { key: 'totalTarget', header: 'Total Target', kind: 'whole', typed: true, group: 'target' },
  { key: 'targetUtd', header: 'Target UTD', kind: 'whole', group: 'target' },
  { key: 'targetPercent', header: 'Target %', kind: 'percent', group: 'target' },
  { key: 'totalCost', header: 'Total Cost', kind: 'money', typed: true, group: 'cost' },
  { key: 'dailySpend', header: 'Daily spend', kind: 'money', group: 'cost' },
  { key: 'costUtd', header: 'Cost UTD', kind: 'money', group: 'cost' },
  { key: 'costPercent', header: 'Cost %', kind: 'percent', group: 'cost' },
  { key: 'budgetLeft', header: 'Budget left', kind: 'money', group: 'cost' },
  { key: 'dailyLeftSpend', header: 'Daily Left spend', kind: 'money', hasLongHeader: true, group: 'cost' },
  { key: 'costVsTarget', header: 'COST% / TARGET %', kind: 'check', hasLongHeader: true, group: 'checks' },
  { key: 'costVsDays', header: 'Cost% / DAYS %', kind: 'check', hasLongHeader: true, group: 'checks' },
]
