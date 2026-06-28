#!/usr/bin/env node
'use strict';

const themes = require('../lib/themes');
const data = require('../lib/data');
const { composeCard } = require('../lib/render');

const HELP = `kkfetch · neofetch, but it's Kris Krüg

usage:
  npx kkfetch [--cascadia] [--no-color] [--json]

flags:
  --cascadia   solarpunk skin (default: terminal-punk)
  --terminal   terminal-punk skin (explicit)
  --no-color   plain text, no ANSI
  --json       print the facts as JSON
  -h, --help   show this

the future belongs to the weird.`;

function parseArgs(argv) {
  const args = { theme: 'terminal', color: true, json: false, help: false };
  for (const a of argv) {
    if (a === '--cascadia') args.theme = 'cascadia';
    else if (a === '--terminal') args.theme = 'terminal';
    else if (a === '--no-color') args.color = false;
    else if (a === '--json') args.json = true;
    else if (a === '-h' || a === '--help') args.help = true;
  }
  if (process.env.NO_COLOR) args.color = false;
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(HELP);
    return;
  }
  if (args.json) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  const theme = themes[args.theme] || themes.terminal;
  console.log('');
  console.log(composeCard(theme, data, { color: args.color }));
  console.log('');
}

main();
