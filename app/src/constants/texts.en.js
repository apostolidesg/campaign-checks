import { PAGE } from './routes.js'
import { TITLE_SEPARATOR, TOOL_NAME } from './sheet.js'
import { SITE_NAME } from './site.js'

export const TEXTS_EN = {
  head: {
    [PAGE.LANDING]: {
      title: `${SITE_NAME}${TITLE_SEPARATOR}See how your campaigns are doing`,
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
  },
  notFound: {
    title: 'Page not found',
    text: 'This address does not lead to a page. It may have changed, or been mistyped.',
    home: 'Go to the home page',
  },
}
