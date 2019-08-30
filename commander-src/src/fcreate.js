#! /usr/bin/env node

var program = require('commander')

program
    .version('0.1.0')
    .command('cte')
    .option('-c, --cte [name]')
    .action((pname, cmd) => {
        console.log(pname);
    })
    .on('option:cte', function(a) {
        console.log(a);
        console.log('cte run');
    })
    .parse(process.argv)
