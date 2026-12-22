import { PAGE } from './routes.js'
import { TITLE_SEPARATOR, TOOL_NAME } from './sheet.js'
import { COMPANY_REGISTER_NUMBER, COMPANY_TAX_NUMBER } from './company.js'
import { CONTACT_EMAIL, SITE_NAME } from './site.js'

export const TEXTS_EN = {
  head: {
    [PAGE.LANDING]: {
      title: `${TOOL_NAME}${TITLE_SEPARATOR}See how your campaigns are doing`,
      description:
        'Load your Google Ads report and get a finished table: how many days each campaign ran, what it spent, and whether it is on track. No sign-up.',
    },
    [PAGE.TOOL]: {
      title: TOOL_NAME,
    },
    [PAGE.PRIVACY]: {
      title: `Company and privacy${TITLE_SEPARATOR}${SITE_NAME}`,
      description: 'Who ALGIO DEV is and what happens with your data: the file you load stays in your browser.',
    },
    [PAGE.NOT_FOUND]: {
      title: `Page not found${TITLE_SEPARATOR}${SITE_NAME}`,
    },
  },
  landing: {
    title: 'See how your campaigns are doing.',
    description:
      'Load your report and get a finished table: how many days each campaign ran, what it spent, and whether it is on track.',
    start: 'Start',
    note: 'For Google Ads reports. No sign-up. Your file stays in your browser.',
    caption: 'An example with made-up campaigns.',
  },
  site: {
    skipLink: 'Skip to content',
    languageLabel: 'Language',
  },
  footer: {
    company: 'ALGIO DEV E.E.',
    town: 'Vrilissia',
    privacy: 'Company and privacy',
  },
  privacy: {
    title: 'Company and privacy',
    home: 'Home',
    lead: 'In short: the file you load never leaves your browser. We set no cookies and we do not count visits.',
    company: {
      title: 'Who we are',
      rows: {
        name: { label: 'Name', value: 'ALGIO DEV E.E.' },
        seat: { label: 'Registered seat', value: 'Agiou Antoniou 148, Vrilissia 15235, Greece' },
        taxNumber: { label: 'Tax number (AFM)', value: COMPANY_TAX_NUMBER },
        registerNumber: { label: 'Business register (GEMI) number', value: COMPANY_REGISTER_NUMBER },
        contact: { label: 'Contact person', value: 'Georgios Apostolidis' },
        email: { label: 'Email', value: CONTACT_EMAIL },
      },
    },
    sections: {
      report: {
        title: 'Your report',
        paragraphs: {
          reads:
            "The tool reads your report inside your browser. The file is not uploaded to our server or to anyone else's.",
          cannotSend:
            "The page cannot send data anywhere: the site's security settings tell your browser not to allow it.",
          kept: 'So that you find your work when you come back, your browser keeps the report, the numbers you typed and your settings on your device. You can delete them at any time with the “Start over” button.',
          excel: 'The Excel file is also made inside your browser and saved on your device.',
        },
      },
      notDone: {
        title: 'What we do not do',
        paragraphs: {
          all: 'We set no cookies. We use no analytics or advertising tools. We have no forms and ask for no sign-up. The fonts load from our own site, not from a third party.',
        },
      },
      hosting: {
        title: 'Hosting',
        paragraphs: {
          all: 'The site is hosted by Netlify (EU/USA, under standard contractual clauses). Like every web server, it records technical details of each visit, such as the IP address, to keep the site safe and working.',
        },
      },
      mail: {
        title: 'If you write to us',
        paragraphs: {
          kept: 'If you send us an email, we keep your message and your address in order to answer you. We do not pass them on to anyone.',
          time: 'We keep them for as long as it takes to help you. If you become a client, for as long as the contract and tax law require.',
        },
      },
      basis: {
        title: 'Legal basis',
        paragraphs: {
          all: 'Our legitimate interest (GDPR Article 6(1)(f)): to keep the site running safely and to answer those who write to us.',
        },
      },
      rights: {
        title: 'Your rights',
        paragraphs: {
          ask: `You can ask to see, correct or delete whatever we hold about you. An email to ${CONTACT_EMAIL} is enough.`,
          authority: 'You can also turn to the Hellenic Data Protection Authority (dpa.gr).',
        },
      },
    },
    updated: 'Last updated: December 2026.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This address does not lead to a page. It may have changed, or been mistyped.',
    home: 'Go to the home page',
  },
}
