# Rules for this repo

Read `README.md` for what the tool is and why.

- **No client data in the repo.** No client names, numbers or real exports in code, tests or commits.
  Client names come from what the user loads or types. Real files stay in the ignored folders.
- **One step at a time.** Build only what George names, then stop.
- **Where things go** (in `app/src`): `constants/` every constant, `model/` the calculations,
  `util/` helpers, `composables/` page state, `components/` the pieces of the page,
  `pages/` one file per page of the site, `router/` which address shows which page,
  `__tests__/` specs and made-up fixtures.
- **Numbers are tested.** Calculations stay equal to the fixtures unless George changes a rule.
- **Excel formats in lowercase**, e.g. `d-mmm-yy`.
- **No new dependencies** and no changes to `package.json` unless asked.
- **No comments in code** unless the why is not obvious.
- **History lives in git.** Commit and push at the end of every significant step: one commit per
  finished step, with a message that says what changed and why. No co-author or assistant lines.
  No session logs in files.
- **Publishing the site is George's action.**
