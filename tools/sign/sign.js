#!/usr/bin/env node
'use strict';
// node tools/sign/sign.js <file> [<file>...]     (private key from the environment variable HOP_SIGN_KEY, never from a file in a repo)
// Writes <file>.sig next to each file. The signed name is the file's path relative to --root (default: its own folder name only).
const fs = require('fs'), path = require('path');
const lib = require('./lib');
const args = process.argv.slice(2);
let root = null; const files = [];
for (let k = 0; k < args.length; k++) { if (args[k] === '--root') root = path.resolve(args[++k]); else files.push(args[k]); }
if (!files.length) { console.error('usage: node tools/sign/sign.js [--root <dir>] <file>...'); process.exit(2); }
if (!process.env.HOP_SIGN_KEY) { console.error('HOP_SIGN_KEY not set'); process.exit(1); }
const priv = lib.privateKey(process.env.HOP_SIGN_KEY);
for (const f of files) {
  const abs = path.resolve(f), name = (root ? path.relative(root, abs) : path.basename(abs)).split(path.sep).join('/');
  const sig = lib.sign(name, fs.readFileSync(abs), priv);
  fs.writeFileSync(abs + '.sig', sig + '\n');
  console.log('signed ' + name + ' (' + fs.statSync(abs).size + ' bytes)');
}
