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
- Type the total target and total cost; pick the KPI per campaign (clicks, impressions, views).
- Days, percentages, budget left and the two checks are worked out by the page.
- What you typed stays in the browser after a refresh.
- Download everything as an `.xlsx`.

## Run it

```sh
cd app
npm install
npm run dev     # the page
npm test        # the tests
npm run build   # the static site, in app/dist
```

Vue 3 + Vite, plain JavaScript, Vitest.
