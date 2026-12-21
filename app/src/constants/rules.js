export const COST_VS_DAYS_FLOOR = 0.9

// A running campaign has quiet stretches of a few days (holidays) that the hand-kept table still counts as running.
export const SHORTEST_PAUSE_IN_DAYS = 7

export const WARNING_TOO_LOW = 0.5
export const WARNING_TOO_HIGH = 2

export const PACE_CHECKS = [
  { percent: 'targetPercent', total: 'totalTarget' },
  { percent: 'costPercent', total: 'totalCost' },
]
