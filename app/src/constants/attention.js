export const REASON = {
  OVER_BUDGET: { key: 'over-budget', label: 'Πέρασε το budget', isMissing: false },
  BEHIND: { key: 'behind', label: 'Πίσω από το κόστος', isMissing: false },
  SLOW: { key: 'slow', label: 'Ξοδεύει αργά', isMissing: false },
  NO_BUDGET: { key: 'no-budget', label: 'Χωρίς budget', isMissing: true },
  NO_TARGET: { key: 'no-target', label: 'Χωρίς στόχο', isMissing: true },
}

export const REASON_ORDER = [REASON.OVER_BUDGET, REASON.BEHIND, REASON.SLOW, REASON.NO_BUDGET, REASON.NO_TARGET]
