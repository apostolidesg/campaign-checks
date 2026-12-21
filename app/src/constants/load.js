export const CSV_EXTENSION = '.csv'

export const PROBLEM = {
  NOT_CSV: 'not-csv',
  EMPTY: 'empty',
  NO_CAMPAIGNS: 'no-campaigns',
}

export const PROBLEM_TEXT = {
  [PROBLEM.NOT_CSV]: (fileName) => `Το «${fileName}» δεν είναι αρχείο .csv. Στο Google Ads διάλεξε .csv στο Download.`,
  [PROBLEM.EMPTY]: (fileName) => `Το «${fileName}» είναι άδειο.`,
  [PROBLEM.NO_CAMPAIGNS]: (fileName) =>
    `Στο «${fileName}» δεν βρέθηκαν καμπάνιες με στήλες Campaign και Clicks. Κατέβασε τον πίνακα των Campaigns, όχι το γράφημα.`,
}

export const UNCHANGED_TEXT = 'Τα τρέχοντα δεδομένα δεν άλλαξαν.'
export const ACCEPTED_FORMAT_TEXT = 'Δέχεται το Campaign report του Google Ads σε .csv, ανά μέρα, μήνα ή χρονιά.'
