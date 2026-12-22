# Current-state architecture (Gulp 3.9 edition)

```
Browser: index.html -> `web/js/app.min.js`, `web/css/app.css`, `web/index.html`
  modules: rules | api (XMLHttpRequest) | session | dom | ui (screens, handlers)   [src/js/*.js (browser globals under one `Pins` namespace)]
        |  same-origin HTTP POST /api/<group>/<method>, JSON, X-Pins-Token
        v
PINS backend (Python 3 stdlib, 127.0.0.1:8085, also serves web/) -> SQLite
```

Build: `gulpfile.js` (gulp 3 task functions, `run-sequence`, `gulp-concat`, `gulp-uglify`, `gulp-minify-css`, `gulp-jshint`, `del`) and `package.json`. Output goes to `web/`, which the backend serves. The token lives in memory only; no cookies, no storage.
