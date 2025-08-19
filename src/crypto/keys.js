const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const KEYS_DIR = path.join(__dirname, '..', '..', 'keys');
const PRIV_PATH = path.join(KEYS_DIR, 'private.pem');
const PUB_PATH  = path.join(KEYS_DIR, 'public.pem');

function ensureDir() {
  fs.mkdirSync(KEYS_DIR, { recursive: true });
}

function generateKeys(bits = 2048) {
  ensureDir();
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: bits,
    publicKeyEncoding:  { type: 'spki',  format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });
  fs.writeFileSync(PRIV_PATH, privateKey, { mode: 0o600 });
  fs.writeFileSync(PUB_PATH,  publicKey);
}

function readPrivate() {
  if (!fs.existsSync(PRIV_PATH)) throw new Error('private.pem não encontrado. Gere as chaves.');
  return fs.readFileSync(PRIV_PATH, 'utf8');
}

function readPublic() {
  if (!fs.existsSync(PUB_PATH)) throw new Error('public.pem não encontrado. Gere as chaves.');
  return fs.readFileSync(PUB_PATH, 'utf8');
}

module.exports = { KEYS_DIR, PRIV_PATH, PUB_PATH, generateKeys, readPrivate, readPublic };
