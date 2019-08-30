var program = require('commander')
var vfs = require('vinyl-fs')
var through = require("through2")
var chalk = require('chalk')
var fs = require('fs-extra')
var path = require('path')

program
  .version(require('../package.json').version)
  .option('-c, --create [name]', 'create project', 'agb')
  .option('-g, --generate', 'generate something')
  .option('-r, --remove', 'remover something')

program.on('--help', function () {
  console.log('     exp');
  console.log('');
  console.log('this is an exp');
  console.log('');
})

program.on('option:create', function () {
  var projectPath = path.resolve(program.create)
  var projectName = path.basename(projectPath)

  fs.ensureDirSync(projectName)

  var cwd = path.join(__dirname, '../tpl/')
  vfs.src(['**/*', '!node_modules/**/*'], { cwd: cwd, dot: true })
    .pipe(through.obj(function (file, enc, callback) {
      if (!file.stat.isFile()) {
        return callback()
      }
      this.push(file)
      return callback()
    }))
    .pipe(vfs.dest(projectPath))
    .on('end', function () {
      console.log('installing');
      process.chdir(projectPath)
    })
    .resume()

})



program.parse(process.argv)

