import { KPI_NAMES } from './kpis.js'

export const PLAN_KEY = 'plan'

export const COLUMNS = [
  { key: 'platform', header: 'Platform', kind: 'text' },
  { key: 'type', header: 'Type', kind: 'text' },
  { key: 'country', header: 'Country', kind: 'text' },
  { key: PLAN_KEY, header: 'Plan', kind: 'text' },
  { key: 'kpi', header: 'KPI', kind: 'text', choices: KPI_NAMES },
  { key: 'start', header: 'Start date', kind: 'date' },
  { key: 'end', header: 'End date', kind: 'date' },
  { key: 'totalDays', header: 'Total days', kind: 'whole' },
  { key: 'daysUtd', header: 'Days UTD', kind: 'whole' },
  { key: 'daysPercent', header: 'Days %', kind: 'percent' },
  { key: 'daysLeft', header: 'Days left', kind: 'whole' },
  { key: 'status', header: 'Status', kind: 'text' },
  { key: 'totalTarget', header: 'Total Target', kind: 'whole', typed: true, startsGroup: true },
  { key: 'targetUtd', header: 'Target UTD', kind: 'whole' },
  { key: 'targetPercent', header: 'Target %', kind: 'percent' },
  { key: 'totalCost', header: 'Total Cost', kind: 'money', typed: true, startsGroup: true },
  { key: 'dailySpend', header: 'Daily spend', kind: 'money' },
  { key: 'costUtd', header: 'Cost UTD', kind: 'money' },
  { key: 'costPercent', header: 'Cost %', kind: 'percent' },
  { key: 'budgetLeft', header: 'Budget left', kind: 'money' },
  { key: 'dailyLeftSpend', header: 'Daily Left spend', kind: 'money', hasLongHeader: true },
  { key: 'costVsTarget', header: 'COST% / TARGET %', kind: 'check', startsGroup: true, hasLongHeader: true },
  { key: 'costVsDays', header: 'Cost% / DAYS %', kind: 'check', hasLongHeader: true },
]
