import { PAGE } from './routes.js'
import { TITLE_SEPARATOR, TOOL_NAME } from './sheet.js'
import { SITE_NAME } from './site.js'

export const TEXTS_EL = {
  head: {
    [PAGE.LANDING]: {
      title: `${SITE_NAME}${TITLE_SEPARATOR}Δες πώς πάνε οι καμπάνιες σου`,
      description:
        'Φόρτωσε το report του Google Ads και πάρε έτοιμο τον πίνακα: πόσες μέρες έτρεξε κάθε καμπάνια, πόσο ξόδεψε και αν πάει όπως πρέπει. Χωρίς εγγραφή.',
    },
    [PAGE.TOOL]: {
      title: TOOL_NAME,
    },
    [PAGE.PRIVACY]: {
      title: `Στοιχεία και απόρρητο${TITLE_SEPARATOR}${SITE_NAME}`,
      description:
        'Τα στοιχεία της ALGIO DEV Ε.Ε. και τι γίνεται με τα δεδομένα σου: το αρχείο που φορτώνεις μένει στον browser σου.',
    },
    [PAGE.NOT_FOUND]: {
      title: `Η σελίδα δεν βρέθηκε${TITLE_SEPARATOR}${SITE_NAME}`,
    },
  },
  landing: {
    title: 'Δες πώς πάνε οι καμπάνιες σου.',
    description: [
      'Φόρτωσε το ',
      { en: 'report' },
      ' και πάρε έτοιμο τον πίνακα: πόσες μέρες έτρεξε κάθε καμπάνια, πόσο ξόδεψε και αν πάει όπως πρέπει.',
    ],
    start: 'Ξεκίνα',
    note: ['Για ', { en: 'reports' }, ' του ', { en: 'Google Ads' }, '. Χωρίς εγγραφή. Το αρχείο μένει στον ', { en: 'browser' }, ' σου.'],
    caption: 'Παράδειγμα με φανταστικές καμπάνιες.',
  },
  site: {
    skipLink: 'Μετάβαση στο περιεχόμενο',
    languageLabel: 'Γλώσσα / Language',
  },
  footer: {
    company: 'ALGIO DEV Ε.Ε.',
    town: 'Βριλήσσια',
    privacy: 'Στοιχεία και απόρρητο',
  },
  privacy: {
    title: 'Στοιχεία και απόρρητο',
    home: 'Αρχική',
  },
  notFound: {
    title: 'Η σελίδα δεν βρέθηκε',
    text: 'Αυτή η διεύθυνση δεν οδηγεί σε κάποια σελίδα. Ίσως άλλαξε ή γράφτηκε λάθος.',
    home: 'Πήγαινε στην αρχική',
  },
}
