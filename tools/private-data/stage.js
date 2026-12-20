#!/usr/bin/env node
'use strict';
// node tools/private-data/stage.js <out dir> [--src <dir, default .>]
// Stages the files named in files.json (and the archived legal versions that match its pattern) into <out dir>, signs each, and proves each signature
// with the PUBLIC key. Needs HOP_SIGN_KEY and HOP_SIGN_PUB in the environment. Exits non-zero on anything odd (rule 19): not JSON, over the size cap,
// fewer than 8 files found, a signature that does not prove. It uploads nothing: the Action does that, only if this exits 0.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const args = process.argv.slice(2);
const out = path.resolve(args[0] || '');
if (!args[0]) { console.error('usage: node tools/private-data/stage.js <out dir> [--src <dir>]'); process.exit(2); }
const si = args.indexOf('--src'); const src = path.resolve(si >= 0 ? args[si + 1] : '.');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'files.json'), 'utf8'));
const signDir = path.join(__dirname, '..', 'sign');
const re = new RegExp(cfg.archive_pattern);
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
const names = cfg.files.slice();
walk(path.join(src, 'legal', 'archive')).map(f => path.relative(src, f).split(path.sep).join('/')).filter(f => re.test(f)).forEach(f => names.push(f));
let n = 0; const staged = [];
for (const name of names) {
  const f = path.join(src, name);
  if (!fs.existsSync(f)) { console.log('absent, skipped: ' + name); continue; }
  const b = fs.readFileSync(f);
  if (b.length > cfg.max_bytes) { console.error(name + ' is over the size cap'); process.exit(1); }
  try { JSON.parse(b.toString('utf8')); } catch (e) { console.error(name + ' is not JSON'); process.exit(1); }
  const dest = path.join(out, name); fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(f, dest); staged.push(dest); n++;
}
if (n < 8) { console.error('only ' + n + ' files found: refusing to publish a thin set'); process.exit(1); }
const run = (tool, a) => { const r = cp.spawnSync(process.execPath, [path.join(signDir, tool), ...a], { stdio: 'inherit' }); if (r.status) process.exit(r.status || 1); };
run('sign.js', ['--root', out, ...staged]);
run('verify.js', ['--pub', process.env.HOP_SIGN_PUB || '', '--root', out, ...staged]);
console.log('signed and proved ' + n + ' files');
