# Campaign Checks

A web page that turns a Google Ads campaign report into the campaign tracking table the team keeps by hand.

## Why

Today the table is a workbook filled in by hand: dates, days, costs, targets and the checks between them.
The page reads the Google Ads export in the browser, fills in what the report already knows,
and leaves only the plan (total target, total cost, KPI) to be typed.
The result can be downloaded as Excel, so the team keeps working the way it does now, with less effort.

## What it does

- Load the Google Ads CSV (campaigns, by year or by month). Nothing is sent anywhere.
- One tab per year, plus "All years". The same columns, in the same order, as the workbook.
- With a report by month, each campaign gets its dates from the months it ran.
  Months with no activity in between do not count as days.
- Type the total target and total cost; pick the KPI per campaign (clicks, impressions, views).
- Days, percentages, budget left and the two checks are worked out by the page.
- The report and what you typed stay in the browser after a refresh. "Ξεκίνα από την αρχή" clears them.
- Download everything as an `.xlsx`.

## The report to download

One file per year is enough: Google Ads → Campaigns → a date range of one year at most →
Segment → Time → Month → the table's Download as `.csv`, with paused and removed campaigns included.
A report by year (All time → Segment → Time → Year) also loads; it shows every year from 1/1 to 31/12.

## Run it

```sh
cd app
npm install
npm run dev     # the page
npm test        # the tests
npm run build   # the static site, in app/dist
```

Vue 3 + Vite, plain JavaScript, Vitest.
