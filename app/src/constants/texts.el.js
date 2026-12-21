import { PAGE } from './routes.js'
import { TITLE_SEPARATOR, TOOL_NAME } from './sheet.js'
import { COMPANY_REGISTER_NUMBER, COMPANY_TAX_NUMBER } from './company.js'
import { CONTACT_EMAIL, SITE_NAME } from './site.js'

const BROWSER = { en: 'browser' }
const COOKIES = { en: 'cookies' }
const EMAIL = { en: 'email' }
const EXCEL = { en: 'Excel' }
const REPORT = { en: 'report' }
const SITE = { en: 'site' }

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
    lead: [
      'Με λίγα λόγια: το αρχείο που φορτώνεις δεν φεύγει από τον ',
      BROWSER,
      ' σου. Δεν βάζουμε ',
      COOKIES,
      ' και δεν μετράμε επισκέψεις.',
    ],
    company: {
      title: 'Ποιοι είμαστε',
      rows: {
        name: { label: 'Επωνυμία', value: 'ALGIO DEV Ε.Ε.' },
        seat: { label: 'Έδρα', value: 'Αγίου Αντωνίου 148, Βριλήσσια 15235' },
        taxNumber: { label: 'ΑΦΜ', value: COMPANY_TAX_NUMBER },
        registerNumber: { label: 'Αριθμός ΓΕΜΗ', value: COMPANY_REGISTER_NUMBER },
        contact: { label: 'Υπεύθυνος επικοινωνίας', value: 'Γεώργιος Αποστολίδης' },
        email: { label: [{ en: 'Email' }], value: [{ en: CONTACT_EMAIL }] },
      },
    },
    sections: {
      report: {
        title: ['Το ', REPORT, ' σου'],
        paragraphs: {
          reads: [
            'Το εργαλείο διαβάζει το ',
            REPORT,
            ' μέσα στον ',
            BROWSER,
            ' σου. Το αρχείο δεν ανεβαίνει σε δικό μας ή σε άλλον διακομιστή.',
          ],
          cannotSend: [
            'Η σελίδα δεν μπορεί να στείλει δεδομένα πουθενά: οι ρυθμίσεις ασφαλείας του ',
            SITE,
            ' το απαγορεύουν στον ',
            BROWSER,
            '.',
          ],
          kept: [
            'Για να βρεις τη δουλειά σου όταν ξαναμπείς, ο ',
            BROWSER,
            ' κρατά στη συσκευή σου το ',
            REPORT,
            ', τους αριθμούς που έγραψες και τις ρυθμίσεις σου. Τα σβήνεις όποτε θες με το κουμπί «Ξεκίνα από την αρχή».',
          ],
          excel: ['Το ', EXCEL, ' φτιάχνεται κι αυτό μέσα στον ', BROWSER, ' σου και αποθηκεύεται στη συσκευή σου.'],
        },
      },
      notDone: {
        title: 'Τι δεν κάνουμε',
        paragraphs: {
          all: [
            'Δεν βάζουμε ',
            COOKIES,
            '. Δεν χρησιμοποιούμε εργαλεία στατιστικών ή διαφημίσεων. Δεν έχουμε φόρμες και δεν ζητάμε εγγραφή. Οι γραμματοσειρές φορτώνουν από το δικό μας ',
            SITE,
            ', όχι από τρίτους.',
          ],
        },
      },
      hosting: {
        title: 'Φιλοξενία',
        paragraphs: {
          all: [
            'Το ',
            SITE,
            ' φιλοξενείται στη ',
            { en: 'Netlify' },
            ' (ΕΕ/ΗΠΑ, με τυπικές συμβατικές ρήτρες). Όπως κάθε διακομιστής, καταγράφει τεχνικά στοιχεία κάθε επίσκεψης, όπως τη διεύθυνση ',
            { en: 'IP' },
            ', για την ασφάλεια και τη λειτουργία του ',
            SITE,
            '.',
          ],
        },
      },
      mail: {
        title: 'Αν μας γράψεις',
        paragraphs: {
          kept: [
            'Αν μας στείλεις ',
            EMAIL,
            ', κρατάμε το μήνυμα και τη διεύθυνσή σου για να σου απαντήσουμε. Δεν τα δίνουμε σε κανέναν.',
          ],
          time: 'Τα κρατάμε όσο χρειάζεται για να σε εξυπηρετήσουμε. Αν γίνεις πελάτης, για όσο ζητούν η σύμβαση και η φορολογική νομοθεσία.',
        },
      },
      basis: {
        title: 'Νομική βάση',
        paragraphs: {
          all: [
            'Το έννομο συμφέρον μας (άρθρο 6 παρ. 1 στ΄ ΓΚΠΔ): να λειτουργεί με ασφάλεια το ',
            SITE,
            ' και να απαντάμε σε όσους μας γράφουν.',
          ],
        },
      },
      rights: {
        title: 'Τα δικαιώματά σου',
        paragraphs: {
          ask: [
            'Μπορείς να ζητήσεις να δεις, να διορθώσεις ή να σβήσουμε ό,τι έχουμε για σένα. Ένα ',
            EMAIL,
            ' στο ',
            { en: CONTACT_EMAIL },
            ' αρκεί.',
          ],
          authority: [
            'Μπορείς επίσης να απευθυνθείς στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (',
            { en: 'dpa.gr' },
            ').',
          ],
        },
      },
    },
    updated: 'Τελευταία ενημέρωση: Δεκέμβριος 2026.',
  },
  notFound: {
    title: 'Η σελίδα δεν βρέθηκε',
    text: 'Αυτή η διεύθυνση δεν οδηγεί σε κάποια σελίδα. Ίσως άλλαξε ή γράφτηκε λάθος.',
    home: 'Πήγαινε στην αρχική',
  },
}
