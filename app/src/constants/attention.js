export const REASON = {
  OVER_BUDGET: { key: 'over-budget', text: 'overBudget', isMissing: false },
  BEHIND: { key: 'behind', text: 'behind', isMissing: false },
  SLOW: { key: 'slow', text: 'slow', isMissing: false },
  NO_BUDGET: { key: 'no-budget', text: 'noBudget', isMissing: true },
  NO_TARGET: { key: 'no-target', text: 'noTarget', isMissing: true },
}

export const REASON_ORDER = [REASON.OVER_BUDGET, REASON.BEHIND, REASON.SLOW, REASON.NO_BUDGET, REASON.NO_TARGET]
