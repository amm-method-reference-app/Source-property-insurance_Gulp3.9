# Modernization path (Gulp 3.9 edition)

Target: **Vite, esbuild or Turbopack**.

Vite, esbuild or Turbopack: replace tasks with the bundler config, convert globals to ES modules, drop `run-sequence` (gulp 4 and bundlers order work themselves), keep `src/` as the source root.

What carries over unchanged: the business rules in `rules.js` ([BUSINESS_RULES.md](BUSINESS_RULES.md)), the API contract ([API_CONTRACT.md](API_CONTRACT.md)) and the test oracle (the backend plus `tests/js/browser_test.py`, which can be pointed at the new build output).
What has to be replaced: the build configuration (`gulpfile.js` (gulp 3 task functions, `run-sequence`, `gulp-concat`, `gulp-uglify`, `gulp-minify-css`, `gulp-jshint`, `del`) and `package.json`), the module system, and the dev loop.
Caution: the baseline for comparison is the **emulated** build, not the real Gulp; run the real build first (see [BRING-UP](../BRING-UP.md)) before treating this edition as a baseline.
