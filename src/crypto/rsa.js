const crypto = require('node:crypto');

function encrypt(publicPem, messageUtf8) {
  const buf = Buffer.from(messageUtf8, 'utf8');
  const cipher = crypto.publicEncrypt(
    { key: publicPem, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
    buf
  );
  return cipher; // Buffer
}

function decrypt(privatePem, cipherBase64) {
  const cipherBuf = Buffer.from(cipherBase64, 'base64');
  const plain = crypto.privateDecrypt(
    { key: privatePem, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
    cipherBuf
  );
  return plain.toString('utf8');
}

module.exports = { encrypt, decrypt };
