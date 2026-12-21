import { CLICKS, IMPRESSIONS, VIEWS } from './kpis.js'

export const CAMPAIGN_COLUMN = 'Campaign'
export const YEAR_COLUMN = 'Year'
export const DAY_COLUMN = 'Day'
export const DAY_AS_YEAR_MONTH_DAY = /^\d{4}-\d{2}-\d{2}$/
export const MONTH_COLUMN = 'Month'
export const MONTH_AND_YEAR = /^([A-Za-z]+) (\d{4})$/
export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
export const STATUS_COLUMN = 'Status'
export const CAMPAIGN_TYPE_COLUMN = 'Campaign type'
export const COST_COLUMN = 'Cost'
export const COLUMN_BY_KPI = { [CLICKS]: 'Clicks', [IMPRESSIONS]: 'Impr.', [VIEWS]: 'TrueView views' }
export const REQUIRED_COLUMNS = [CAMPAIGN_COLUMN, COLUMN_BY_KPI[CLICKS]]
export const ACTIVITY_COLUMNS = ['Impr.', 'Clicks', 'Cost']

export const TOTAL_PREFIX = 'Total:'

export const TIME_COLUMNS = [DAY_COLUMN, MONTH_COLUMN, YEAR_COLUMN]
export const PREVIEW_COLUMNS = [CAMPAIGN_COLUMN, STATUS_COLUMN, CAMPAIGN_TYPE_COLUMN, 'Impr.', 'Clicks', COST_COLUMN]
export const PREVIEW_ROW_COUNT = 5
