# algiodev.gr: the site becomes the home of the tool

Agreed with George on 2026-12-21, one decision at a time. Nothing here is built yet.
The approved look is in `docs/site-draft.html`. Open it from disk; it needs `app/node_modules` for the fonts.

## Why

algiodev.gr sells ready-made websites. The company no longer does that, so the landing says the wrong thing.
The site starts over. For now it is one thing: the tool, open to anyone who wants to use it.
More tools may come later, each at its own address.

## Pages

| Address | What |
|---|---|
| `/` and `/en/` | The landing, Greek and English |
| `/campaign-checks/` and `/en/campaign-checks/` | The tool |
| `/aporrito/` and `/en/privacy/` | Company details and privacy |
| any other address | Our "not found" page |

- The language is the address. Greek is the default. Nothing guesses the language from the browser.
- `/aporrito/` keeps the address it has today.
- `/frontistiria/` and the old samples go.
- `robots.txt`, `sitemap.xml` and `security.txt` move over, changed for the new pages.
- The tool keeps `noindex`, as a response header on its two addresses. The landing and the privacy page are indexable.

## The landing

Top to bottom:

1. The name "Algiodev" as text, no mark. On the right, two small pills, «ελ» and «en». The active one is filled.
2. Title, description, one button, one small line.
3. A small example table with made-up campaigns, in the tool's own columns, and a caption that says it is an example.
4. A quiet footer, one line: the company name and the town on the left; a link to the details and privacy page and the email on the right.

No forms, no data-entry fields, no photos.

### Copy (locked)

| | Greek | English |
|---|---|---|
| Title | Δες πώς πάνε οι καμπάνιες σου. | See how your campaigns are doing. |
| Description | Φόρτωσε το report και πάρε έτοιμο τον πίνακα: πόσες μέρες έτρεξε κάθε καμπάνια, πόσο ξόδεψε και αν πάει όπως πρέπει. | Load your report and get a finished table: how many days each campaign ran, what it spent, and whether it is on track. |
| Button | Ξεκίνα | Start |
| Small line | Για reports του Google Ads. Χωρίς εγγραφή. Το αρχείο μένει στον browser σου. | For Google Ads reports. No sign-up. Your file stays in your browser. |
| Caption | Παράδειγμα με φανταστικές καμπάνιες. | An example with made-up campaigns. |
| Footer link | Στοιχεία και απόρρητο | Company and privacy |
| Skip link | Μετάβαση στο περιεχόμενο | Skip to content |

The register number is not on the landing. It lives on the details and privacy page, one click away.

### The example table

Columns as the tool names them: Plan, Start date, End date, Total days, Days %, Cost %, Cost% / DAYS %.
Four made-up campaigns, with Greek names on the Greek page and English names on the English one.
The numbers follow the tool's own rules (the last column is TRUE when Cost % is at least 90% of Days %).
The example copies the tool's look. When the tool's table changes, the example follows.

## Look

| Token | Value | Used for |
|---|---|---|
| ground | `#f1f4f3` | page |
| surface | `#ffffff` | the table card, a pill under the pointer |
| ink | `#14231f` | title, name, cells, pills, focus ring |
| soft | `#3d4f4a` | description, small line, caption, table heads, footer |
| accent | `#075e54` | the button; `#064b43` under the pointer |
| yes | `#095c3b` | TRUE and its tick |
| no | `#a3262d` | FALSE and its cross |
| line | `#dde3e1` | lines between table rows |

- Type: Sofia Sans, the face the tool already carries. Sofia Sans Semi Condensed in the table.
- No text under 16px.
- The button is a pill, 60px high. The language pills look 34px high and take 44px of touch height.
- The card has a soft shadow and no border. Radius 14px.
- One motion: the cells of the example land row by row when the page opens. It plays only when the system allows motion.
- Tab icon: the tool's three bars, in the accent colour. The old "A" goes.

## Accessibility

The bar is WCAG 2.2, level AA. Where it costs nothing we hold AAA for text contrast.

- Contrast: text at least 4.5:1 (we hold 7:1), large text 3:1, controls and meaningful marks 3:1.
  Measured on the draft: every text 7.3:1 or more, the button's shape 6.9:1, pills, focus ring and marks 7.3:1 or more.
  The thin row lines and the card's edge are below 3:1. They are separators and carry no information.
- This holds for text, buttons, tables and pictures alike. For pictures: no text baked into a picture; text over a picture sits on a solid ground that passes; every picture has a description.
- TRUE and FALSE are a word and a mark, never colour alone.
- A skip link is the first stop of the Tab key. Every control shows a clear focus ring.
- After a change of page the tab title changes and focus moves to the page's main heading.
- Each page states its language. English words inside Greek text are marked as English.
- The table is a real table with headers. Its scroll area can be reached and scrolled by keyboard when it overflows.

## How it is built

One Vue app, the one in `app/`. Everything is a component, so pieces can be added and taken out.

- **Router:** `vue-router`. A new dependency, approved by George for this.
- **Folders:** two new ones in `app/src`, `pages/` and `router/`. `CLAUDE.md` gets both.
- **Pages:** landing, tool, details and privacy, not found. The tool's page is today's `App.vue`, moved as it is.
- **Shared pieces:** the name, the language pills, the footer, the skip link. The tool uses them too.
- **Texts:** one file per language in `constants/`, read through a small composable. No library.
- **Each page loads only its own code.** The landing does not download the tool.
- **Head:** title, description, canonical address, the pair of language links and the page language are set per page.
- **Colours:** one set for the landing and the tool, in `app/src/assets/css/colours.css` (George, 2026-12-21). The values are the landing's; the tool's other tokens took matching values. A test keeps every colour in that file and measures every pair.
- **Vite `base`** changes from `./` to `/`, because addresses now have depth.
- **Kept data:** the tool's report and typed numbers stay where they are in the browser, the same in both languages.

## Checks

1. **Tests in the repo, no browser.** They run with `npm test` and on Netlify before every publish.
   - Contrast of every declared colour pair against the limits above.
   - Each page, rendered in the test: one main heading, headings in order, the skip link, a description on every picture.
   - Both languages have the same pieces and no empty text.
   - Links point to pages that exist.
   - The footer carries the company and the link.
   - No address of another site in what the pages load.
   - The security headers are in place.
   - `robots.txt` and `sitemap.xml` list the right pages.
   - The landing and the privacy page have no forms.
2. **Lighthouse inside the Netlify build.** Accessibility 100, best practices 100, SEO 100, performance at least 90. Below that, nothing is published.
3. **By hand, on big changes.** Keyboard, VoiceOver, a phone's width, zoom at 200% and 400%. The list is `docs/checks-by-hand.md`.

Left behind from the old gate: everything about previews, leads, sector packs, themes and school wording;
the automatic design detector (it needs a program this Mac does not have, so it stays a pass by hand);
the hashes of the security policy inside the HTML (the policy becomes a header).

One gain from the headers: the policy forbids the browser to send data anywhere from the site.
Then "your file stays in your browser" is enforced by the browser itself. Proven in Chrome on 2026-12-21 with a local server
that applies `_headers`: the tool works, the Excel downloads, and every attempt to send or load from outside is refused.

## Publishing

- Netlify reads the GitHub repo. It publishes only from the branch `production`.
- A push to `main` publishes nothing.
- Netlify runs the tests, then the build. A red test stops the publish.
- George, once: connect the Netlify site `algiodev-gr` to the repo and set `production` as the branch.
- George, each time: `git push origin main:production`.
- The domain and the Netlify site stay as they are. Headers and redirects move over from the old site.

### The first publish, in this order

The first publish replaces the live site at once, so it is done behind a lock.

1. In Netlify, on the site `algiodev-gr`: Deploys, "Lock to stop auto publishing". The live site stays as it is. Netlify's docs: new pushes are still built, each at an address of its own, but not published.
2. `git push origin main:production`. This makes the branch, so that Netlify can offer it. Nothing is connected yet, so nothing is built.
3. Connect the site to the GitHub repo and set `production` as the production branch. The docs do not say whether connecting builds at once. If no build starts, "Trigger deploy" starts one.
4. Open the address of that build and go through `docs/checks-by-hand.md`. Look also at what Netlify's docs leave open: the `noindex` header on `/campaign-checks/`, the security headers on a page the app answers (`/aporrito/`), and that a push to `main` builds nothing.
5. "Publish deploy" on that build. Unlock when the site is seen to be right.

## Order of steps

One step at a time. George names each one.

1. Router and the skeleton of the pages. The tool moves to `/campaign-checks/`.
2. Shared pieces: the landing's colours, the name, the language pills, the footer.
3. The landing in Greek, with the example table and the contrast test.
4. The texts file per language, and the landing in English.
5. Details and privacy, and the "not found" page.
6. Title and description per page, robots, sitemap, tab icon.
7. The tests of the pages and of the headers.
8. The tool in English.
9. Netlify, and the first publish. Publishing is George's action.

Later: ready HTML without JavaScript, if we want it.

## Accepted

- The pages need JavaScript to show.
- A wrong address shows our "not found" page, but the server answers 200, not 404.
- Link previews show the Greek title and description for every address.

## Open

- The texts of the privacy page are written, in both languages (`privacy.*` in the texts; the two numbers of the company in `constants/company.js`). George read the text and confirmed the company details on 2026-12-22. It was not written by a lawyer.
- The old page's notice about emails to businesses does not come over: that work is finished (George, 2026-12-22).
- Whether a free tool must show its register number by law is a question for the lawyer. Until then it stays on the privacy page.
- Lighthouse is in the build (George said yes, 2026-12-22): the plugin `@netlify/plugin-lighthouse` in `devDependencies`, its limits in `netlify.toml`. It runs after the build and before the publish, on the built folder served as plain files. So it sees the Greek landing only: the other addresses exist only when the app answers them. First run, 2026-12-27, on the build that went live: performance 94, accessibility 100, best practices 100, SEO 100. The plugin brings 310 packages used only while building, and `npm audit` marks 14 of them high. None of them is in what visitors download (`npm audit --omit=dev`: 0). Install with `PUPPETEER_SKIP_DOWNLOAD=1 npm install`, so that no browser is downloaded onto the Mac.
- Seen on the live site after the first publish (2026-12-27): the `noindex` header reaches `/campaign-checks/` and `/en/campaign-checks/` when the app answers them, and no other page; the security headers reach every page; `www`, `http` and `algiodev-gr.netlify.app` lead to `https://algiodev.gr` with 301. A deploy's own address (`<id>--algiodev-gr.netlify.app`) gets `noindex` on every page from Netlify itself. Not yet seen: that a push to another branch is skipped.
- Each page now sets its own head: title, description, language, the address to prefer, the pair of language links. The page shell no longer says `noindex`; it says nothing to search engines, because a search engine that reads `noindex` in the shell does not run the app to see it taken back. The tool and the "not found" page add `noindex` themselves when they open, next to the header the server sends for the tool. The sitemap lists the four pages meant to be found, each with its pair.
- After a new publish, a page left open asks for files that no longer exist. The site then asks the server for the address afresh, so the visitor lands where they were going. It does not try again when the very first page of a visit fails, so it cannot go round in circles. Seen in Chrome with an imitated publish.
- The tool's admin frame (sidebar, pages of its own after the `#` in the address) came in from the branch `ui-ux-research` on 2026-12-21. It is the page of `/campaign-checks/`. Its pages can become addresses of their own later.
  - One set of colours for both, the landing's (2026-12-21). Every text holds 7:1, except the tool's coloured words: teal links 6.9:1, teal on its tint 6.5:1, red on its tint 6.1:1, amber 5.8:1. All above 4.5:1.
  - When the page changes, the site names the tab after it and moves focus to its main heading; it does not move focus when the site first opens. Inside the tool, the tool does both for its own pages. A change of language counts as a change of page.
  - The tool in English (step 8) covers the sidebar and all its pages.
  - Step 2 is built: the name, the language pills, the footer and the skip link are components. The landing, the privacy page and the not-found page sit in one frame with them. The tool carries the skip link and the footer.
  - The language mechanism is built (step 4, the part that does not show): `/en/` and `/en/privacy/` exist, anything else under `/en/` is the "not found" page in English, the texts are one file per language and pages read them with `useTexts()`. Every piece of the site reads its words from there.
  - The titles and descriptions of the pages are in `constants/texts.*.js` under `head`. The landing's tab title starts with the name of the tool, "Campaign Checks", in both languages (George, 2026-12-22).
  - The tab icon is the three bars on the accent colour. It is one SVG file; no PNG and no Apple touch icon yet.
  - Step 7, the tests of the pages, is in `__tests__/site/pages.spec.js`: headings in order, the skip link first, links that lead to a page that exists, every picture described or hidden, no form on the pages meant to be found, nothing loaded from another site.
  - Steps 1 to 7 are built (2026-12-21). The details and privacy page and the "not found" page have their look, in both languages. Seen in Chrome under the security policy: every page in both languages, the change of language, the keyboard order of the landing (eight stops, each with a ring), no violation.
  - Step 8 is built (2026-12-22): the tool in English at `/en/campaign-checks/`, every word of it in the texts of both languages, the language pills at the foot of its sidebar. A change of language stays on the same section and keeps the loaded report. The Excel and the column names of the table are the same in both languages. Seen in Chrome under the security policy with the made-up report: no Greek letter on the English tool, no violation. What is left is step 9, George's.
  - Step 9 is done (2026-12-27): Netlify builds from the `production` branch of `apostolidesg/campaign-checks`, and the build of `7b77009` is live on algiodev.gr. Done in Chrome by Claude with George's yes; George gave the Netlify app access to this one repository on GitHub. Auto publishing is on again: from now on, a push to `production` goes live by itself if the tests and Lighthouse pass. To go back, pick an older deploy in Netlify and press "Publish deploy".

## Not part of this

- The old folder `algiodev-site` stays untouched as an archive. George deletes it when he wants.
- New features of the tool, and the automation with a script.
