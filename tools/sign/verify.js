#!/usr/bin/env node
'use strict';
// node tools/sign/verify.js --pub <public key b64url> [--root <dir>] <file>...    (each file needs <file>.sig beside it)
// Exit 0 only if every file verifies. A missing .sig is a failure, never a skip.
const fs = require('fs'), path = require('path');
const lib = require('./lib');
const args = process.argv.slice(2);
let pub = null, root = null; const files = [];
for (let k = 0; k < args.length; k++) { if (args[k] === '--pub') pub = args[++k]; else if (args[k] === '--root') root = path.resolve(args[++k]); else files.push(args[k]); }
if (!pub || !files.length) { console.error('usage: node tools/sign/verify.js --pub <key> [--root <dir>] <file>...'); process.exit(2); }
const key = lib.publicKey(pub); let bad = 0;
for (const f of files) {
  const abs = path.resolve(f), name = (root ? path.relative(root, abs) : path.basename(abs)).split(path.sep).join('/');
  if (!fs.existsSync(abs + '.sig')) { console.log('FAIL  ' + name + '  (no .sig)'); bad++; continue; }
  const ok = lib.verify(name, fs.readFileSync(abs), fs.readFileSync(abs + '.sig', 'utf8'), key);
  console.log((ok ? 'ok    ' : 'FAIL  ') + name); if (!ok) bad++;
}
process.exit(bad ? 1 : 0);
