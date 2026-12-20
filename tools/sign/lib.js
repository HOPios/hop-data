'use strict';
// Ed25519 signing for the files Hop publishes (sec1, 19 Dec 2026). Node's own crypto only; no packages.
// What is signed: the bytes "hop-data/1\n" + <file name> + "\n" + <file bytes>. The name is inside the signature so a good file
// cannot be served under another name (notices.json passed off as flags.json). The signature file holds one line: base64url of the 64 bytes.
const crypto = require('crypto');
const PREFIX = 'hop-data/1\n';
const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Buffer.from(String(s).trim().replace(/-/g, '+').replace(/_/g, '/'), 'base64');
const message = (name, bytes) => Buffer.concat([Buffer.from(PREFIX + name + '\n', 'utf8'), Buffer.from(bytes)]);
// private key: PEM (PKCS8) text, or its base64 (what a one-line secret holds)
function privateKey(text) {
  const t = String(text).trim();
  const pem = t.startsWith('-----BEGIN') ? t : Buffer.from(t, 'base64').toString('utf8');
  return crypto.createPrivateKey(pem);
}
// public key: base64url of the raw 32 bytes (what the app and the website carry)
function publicKey(b64) {
  const raw = unb64u(b64);
  if (raw.length !== 32) throw new Error('public key must be 32 bytes, got ' + raw.length);
  const spki = Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), raw]);
  return crypto.createPublicKey({ key: spki, format: 'der', type: 'spki' });
}
const rawPublic = priv => { const der = crypto.createPublicKey(priv).export({ format: 'der', type: 'spki' }); return b64u(der.subarray(der.length - 32)); };
function sign(name, bytes, priv) { return b64u(crypto.sign(null, message(name, bytes), priv)); }
function verify(name, bytes, sigText, pub) {
  try {
    const sig = unb64u(sigText);
    if (sig.length !== 64) return false;
    return crypto.verify(null, message(name, bytes), pub, sig);
  } catch (e) { return false; }
}
module.exports = { b64u, unb64u, privateKey, publicKey, rawPublic, sign, verify, PREFIX };
