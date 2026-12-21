# What else can be automated

Researched on 2026-12-21 from Google, Meta and LinkedIn documentation (links below).
Points marked *unconfirmed* were not found in official docs. Nothing is built; each item is a step for George to pick.

## Today's manual work

1. Download the Google Ads report by hand, with the right period, segment and status filter.
2. Load it in the page.
3. Type the plan: Total Target, Total Cost, KPI per campaign. It stays in one browser only.
4. Meta and LinkedIn campaigns are not covered at all.

## Ranked shortlist

| # | Automation | Removes | Size | Needs | Risks |
|---|---|---|---|---|---|
| 1 | **Google Ads Script → Google Sheet, daily**, run from the manager (MCC) account | Steps 1–2: the export, the segment limits, the hidden paused / removed campaigns, the separate settings report for dates | S–M | MCC access, one Google login to authorise it, a Sheet. No money, no approval | Runs under one person's login; batches of 50 accounts |
| 2 | **The page reads that Sheet** (published as CSV) instead of an upload | The upload | S | Nothing new | Anyone with the link can read it; refresh delay *unconfirmed* |
| 3 | **The plan as a Google Sheet** (budget, planned price, target, fee %), read by the page | Step 3 retyping, and the plan stuck in one browser; "for us" cost = client cost × (1 − fee) | S to read, M to also write from the page | For writing: a Google Cloud project, OAuth with the `drive.file` scope | Consent screen and test users to set up |
| 4 | **Meta: scheduled report by email + a Meta CSV reader in the page** | Retyping Meta numbers | S–M | Nothing new | Column names change with language and saved view; schedule details *unconfirmed* |
| 5 | LinkedIn: manual CSV + reader | One campaign's retyping | S | — | Low value for one campaign |
| 6 | Later, optional: Looker Studio for clients | A client-facing dashboard | M | Free for Google Ads; Meta through a paid connector, about $15–50 a month | Recurring cost, a second tool |

Inside the page, with no outside service:

- **Total Target from budget ÷ planned price.** In her sheet every Total Target is budget ÷ a planned price per click or view. Typing the price once per type would fill the targets.
- **Fee % for the "for us" view.** One number gives the second Total Cost.
- Sums row, status words, the strict `>` rule: already on the list.

Not now: the Google Ads API or Meta API called directly. Each needs a small backend (for example a Netlify Function),
access approval, and more time than 5–10 hours a week allows.

## Facts behind the shortlist

- **Ads Scripts** run on a schedule (once, daily, weekly, monthly), query with GAQL and write to a Sheet with
  `exportToSheet()`; no developer token is mentioned. Limits: 30 min a run; a manager script works on up to 50 accounts
  at a time. [schedule](https://support.google.com/google-ads/answer/188712) ·
  [reports](https://developers.google.com/google-ads/scripts/docs/features/reports) ·
  [limits](https://developers.google.com/google-ads/scripts/docs/limits) ·
  [manager scripts](https://developers.google.com/google-ads/scripts/docs/concepts/manager-scripts)
- **No 16-day limit in GAQL:** day segments go back 37 months, month segments 11 years.
  [date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges)
- **Campaign dates:** from API v23 the fields are `campaign.start_date_time` / `end_date_time`.
  [v23 diff](https://developers.google.cn/google-ads/api/diff-tool/v23/versus-v22/diffs/resources/campaign?hl=en)
- **All statuses:** filter with `campaign.status IN ('ENABLED','PAUSED','REMOVED')`; the default is *unconfirmed*
  in official docs.
- **Scheduled reports in the Google Ads UI** can be emailed as CSV, but only to users of the account; whether they
  can carry start / end dates next to numbers is *unconfirmed*.
  [scheduling](https://support.google.com/google-ads/answer/2404176?hl=en)
- **Google Ads API from the browser** has no CORS support; it needs a backend. Access is now tied to the Google Cloud
  project (Explorer: production accounts, 2,880 operations a day). Taken from the research, *not checked by me*.
  [policy](https://developers.google.com/google-ads/api/docs/api-policy) ·
  [access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels)
- **Meta Insights API** gives reach, impressions, clicks and spend per campaign, by day or month; client accounts need
  advanced `ads_read` access through App Review.
  [insights](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-group/insights/) ·
  [authorization](https://developers.facebook.com/docs/marketing-api/overview/authorization)
- **Sheets from the browser:** the `drive.file` scope is non-sensitive and reaches only the files the app opens or makes;
  apps under 100 users or internal to a Workspace skip verification.
  [scopes](https://developers.google.com/workspace/sheets/api/scopes) ·
  [verification](https://support.google.com/cloud/answer/13464323)
- **Looker Studio** has a Google Ads connector (up to 50 sub-accounts per source; campaigns with no impressions are left out).
  [connector](https://docs.cloud.google.com/looker/docs/studio/connect-to-google-ads)

## Questions for George

- Do we have access to the manager (MCC) account that holds the client accounts?
- Is a Google Sheet acceptable as the shared place for the plan, or must it stay a file?
- Meta: how many clients, and does Alexia download Meta numbers today or copy them by hand?
