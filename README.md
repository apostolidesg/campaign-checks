# Campaign Checks

A web page that turns a Google Ads campaign report into the campaign tracking table the team keeps by hand.

## Why

Today the table is a workbook filled in by hand: dates, days, costs, targets and the checks between them.
The page reads the Google Ads export in the browser, fills in what the report already knows,
and leaves only the plan (total target, total cost, KPI) to be typed.
The result can be downloaded as Excel, so the team keeps working the way it does now, with less effort.

## What it does

- Load the Google Ads CSV (campaigns, by day, by month or by year). Nothing is sent anywhere.
- One tab per year, plus "All years". The same columns, in the same order, as the workbook.
- With a report by day, each campaign starts on its first day with activity and ends on its last.
  A campaign still running at the end of the report runs to 31/12.
  Seven or more days in a row with no activity are a pause and do not count as days; fewer do count.
  The seven is a setting on the page, kept in the browser with the report.
- A report by month gives the same with whole months.
- Type the total target and total cost; pick the KPI per campaign (clicks, impressions, views).
- Days, percentages, budget left and the two checks are worked out by the page.
- The report and what you typed stay in the browser after a refresh. "Ξεκίνα από την αρχή" clears them.
- Download everything as an `.xlsx`.

## The rules

The numbers behind the calculations are decisions, and they live in one file, `app/src/constants/rules.js`:
how many quiet days make a pause, the floor of the cost against days check, the limits of the orange cells.
What a person can change on the page starts from `app/src/constants/settings.js`.

## The report to download

One file per year is enough: Google Ads → Campaigns → the year as the date range →
the table's Download → More options → add the segment Day → `.csv`, with paused and removed campaigns included.
The table itself does not show the Day segment for a whole year; the download does.

A report by month (Segment → Time → Month, then Download as `.csv`) also loads, with dates by whole months.
So does a report by year (All time → Segment → Time → Year); it shows every year from 1/1 to 31/12.

## Run it

```sh
cd app
npm install
npm run dev     # the page
npm test        # the tests
npm run build   # the static site, in app/dist
```

Vue 3 + Vite, plain JavaScript, Vitest, `vue-router`.

## Addresses

The app is the whole site of algiodev.gr. Each address is a page in `app/src/pages`:

| Address | Page |
|---|---|
| `/` and `/en/` | the landing, Greek and English |
| `/campaign-checks/` and `/en/campaign-checks/` | the tool |
| `/aporrito/` and `/en/privacy/` | company details and privacy |
| anything else | "not found", in English under `/en/` |

The server must answer every address with `index.html`; the app picks the page. `npm run dev` and
`npm run preview` already do. The design of the site is in `docs/site-design.md`.

The language is the address. The addresses are one table, `PATHS` in `constants/routes.js`. The texts are
one file per language, `constants/texts.el.js` and `constants/texts.en.js`; a page reads them with
`useTexts()`, which also gives the address of each page in the language of the visitor. A word of
another language inside a text is written as `{ en: 'report' }`, so that it is read out in its own voice.
A test keeps the two files with the same pieces and no empty text.

Each page sets its own head when it opens (`util/pageHead.js`): title, description, language, the address
to prefer and the pair of language links. The tool and the "not found" page say `noindex` there. The
page shell (`index.html`) carries the Greek landing's title and description for the moment before the
app starts, and for link previews, which do not run the app.

## Server files

`app/public` holds what Netlify reads next to the built pages: `_headers` (the security policy: the pages load
only the site's own files and may not send anything anywhere), `_redirects` (one host, and every address answered
by the app), `robots.txt`, `sitemap.xml`, `security.txt`. `netlify.toml` at the root says how Netlify builds: tests
first, then the build, and only on the `production` branch. `npm run preview` does not apply `_headers`.
