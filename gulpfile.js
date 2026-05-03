
const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass')); 
const browserSync = require('browser-sync').create(); 


function compileSass() {
  return src('src/scss/**/*.scss') 
    .pipe(sass().on('error', sass.logError)) 
    .pipe(dest('dist/css')) 
    .pipe(browserSync.stream()); 
}


function serve() {
  browserSync.init({
    server: {
      baseDir: './dist' 
    }
  });


  watch('src/scss/**/*.scss', compileSass); 
  watch('src/*.html').on('change', browserSync.reload); 
  
}


function copyHtml() {
    return src('src/*.html')
        .pipe(dest('dist/'));
}


exports.compileSass = compileSass;
exports.copyHtml = copyHtml;
exports.serve = serve;


exports.default = series(parallel(compileSass, copyHtml), serve);
