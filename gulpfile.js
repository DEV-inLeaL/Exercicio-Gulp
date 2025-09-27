const gulp = require('gulp');
const compiladorsass = require('gulp-sass')(require('sass'));
const compiladordeimagen = require('gulp-imagemin');
const compiladorjs = require('gulp-uglify');

function compiladordesass(){
    return gulp.src('./source/main.scss')
    .pipe(compiladorsass())
    .pipe(gulp.dest('./build'));
}

function comprimeimagem(){
    return gulp.src('./source/imagens/*')
    .pipe(compiladordeimagen())
    .pipe(gulp.dest('./build/images'))
}

function comprimejs(){
    return gulp.src('./source/aritmetica.js')
    .pipe(compiladorjs())
    .pipe(gulp.dest('./build'))
}

exports.sass = compiladordesass;
exports.imagem = comprimeimagem;
exports.js = comprimejs;