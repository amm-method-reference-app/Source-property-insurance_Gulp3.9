# Static validation (Gulp 3.9 edition)

Run: `python -W ignore -I tools/qa/contract-check.py --mutate` (2026-12-21).

| Check | Method | Result |
| --- | --- | --- |
| Routes, argument names, required arguments | client source parsed as text vs live backend signatures | PASS (9 operations + login/logout) |
| Response fields read | every snake_case key must appear in a live reply | PASS |
| Rating constants, age and deductible tables, claim machine | client text vs backend `rules.py` | PASS |
| Permission names | must exist in the backend | PASS |
| Module member existence, call arity, `data-act` handlers, DOM ids | text rules | PASS |
| Build wiring and version pins | `gulpfile.js` (gulp 3 task functions, `run-sequence`, `gulp-concat`, `gulp-uglify`, `gulp-minify-css`, `gulp-jshint`, `del`) and `package.json` | PASS |
| Era bans (no ES2015+), bracket balance | text rules | PASS |
| Mutations | 21 deliberate breakages | 21 of 21 caught |

**What this cannot show:** that the real Gulp builds the project, or that any package version installs.
