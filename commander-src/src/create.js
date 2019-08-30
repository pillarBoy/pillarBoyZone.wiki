#! /usr/bin/env node

var program = require('commander')
var vfs = require('vinyl-fs')
var through = require("through2")
var chalk = require('chalk')
var fs = require('fs-extra')
var path = require('path')

program
  .command('rm <dir>')
  .action((name, cmd) => {
    console.log(name);
  })
  .version(require('../package.json').version)

program.parse(process.argv)

