# Decisions and sources (Gulp 3.9 edition)

Web **search was unavailable** in the build session. Facts come from pages fetched directly on 2026-12-21 (Wikipedia, and the official download sites for the vendored files): secondary sources only, nothing was checked against project documentation.

## Era and version facts used
* Checked against the public npm registry on 2026-12-21: every pinned package version in package.json exists there (several declare old Node engines such as >= 0.8.0). That shows the versions exist, **not** that they install or run on any particular Node.
* gulp is an open-source JavaScript streaming build system; the Wikipedia infobox gives 1.0.0 as 2013-09-26 (taken from libraries.io, as cited there) and 5.0.1 as latest, read 2026-12-21.
* **Not confirmed (UNVERIFIED):** that 3.9.1 and the listed plugins are the right 2015 set; plugin APIs; Node version.

## Choices
* Gulp 3 style (`gulp.task(name, deps/fn)`, `run-sequence`) rather than gulp 4 `series/parallel`, because that is the era profile.
* Source in `src/`, generated output in `web/`.
* Same browser-globals source as the Grunt edition so the two builds can be compared.

## Deviations
* No Node.js or npm was installed (the owner chose source-complete only), so **the real Gulp was never run**; the tests use a Python emulation of the build step.
* The requested era is 2010-2018; only the profile in the title is implemented.
* Backend reused unchanged from the other PINS editions. The client is deliberately small (9 operations).
