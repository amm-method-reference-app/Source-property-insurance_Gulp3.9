/* Gulp 3.9 build for the PINS Quote Desk (2015-era profile). UNVERIFIED: plugin names and the del() callback form were written from memory; never run.
 * gulp build  = clean, then lint + scripts + styles + html in parallel (output goes to web/, which the PINS backend serves) */
var gulp = require('gulp');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');
var minifyCss = require('gulp-minify-css');
var jshint = require('gulp-jshint');
var del = require('del');
var runSequence = require('run-sequence');

var scripts = ['src/js/rules.js', 'src/js/api.js', 'src/js/session.js', 'src/js/dom.js', 'src/js/ui.js', 'src/js/main.js'];

gulp.task('clean', function (done) {
    del(['web'], done);
});

gulp.task('lint', function () {
    return gulp.src(scripts).pipe(jshint('.jshintrc')).pipe(jshint.reporter('default'));
});

gulp.task('scripts', function () {
    return gulp.src(scripts).pipe(concat('app.min.js')).pipe(uglify()).pipe(gulp.dest('web/js'));
});

gulp.task('styles', function () {
    return gulp.src('src/css/app.css').pipe(minifyCss()).pipe(gulp.dest('web/css'));
});

gulp.task('html', function () {
    return gulp.src('src/index.html').pipe(gulp.dest('web'));
});

gulp.task('build', function (done) {
    runSequence('clean', ['lint', 'scripts', 'styles', 'html'], done);
});

gulp.task('watch', function () {
    gulp.watch('src/**/*', ['build']);
});

gulp.task('default', ['build']);
