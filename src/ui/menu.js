const readline = require('node:readline');
const { generateKeys, readPrivate, readPublic, PRIV_PATH, PUB_PATH } = require('../crypto/keys');
const { encrypt, decrypt } = require('../crypto/rsa');

function ask(rl, q) {
  return new Promise(res => rl.question(q, a => res(a)));
}

function printBytes(buffer) {
  const decimals = Array.from(buffer.values());
  console.log('Texto encriptado (bytes):');
  console.log(decimals);
  console.log('\nCipher (Base64) — cole este valor para decriptar:');
  console.log(buffer.toString('base64'));
}

async function runMenu() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('==============================');
  console.log(' RSA (OAEP/SHA-256) - MENU');
  console.log('==============================');
  console.log('[1] Gerar novas chaves');
  console.log('[2] Encriptar uma mensagem');
  console.log('[3] Decriptar uma mensagem (Base64)');
  console.log('[0] Sair');

  for (;;) {
    const op = await ask(rl, '\nEscolha: ');
    try {
      if (op === '1') {
        generateKeys(2048);
        console.log('Chaves geradas:');
        console.log('  Pública :', PUB_PATH);
        console.log('  Privada :', PRIV_PATH);
      } else if (op === '2') {
        const msg = await ask(rl, 'Digite o texto original: ');
        const pub = readPublic();
        const cipher = encrypt(pub, msg);

        console.log('\n=== Demonstração ===');
        console.log('Texto original:\n' + msg + '\n');
        printBytes(cipher);
      } else if (op === '3') {
        const b64 = await ask(rl, 'Cole o ciphertext em Base64: ');
        const priv = readPrivate();
        const plain = decrypt(priv, b64.trim());

        console.log('\n=== Demonstração ===');
        console.log('Texto decriptado semelhante ao original:\n' + plain);
      } else if (op === '0') {
        break;
      } else {
        console.log('Opção inválida.');
      }
    } catch (e) {
      console.error('Erro:', e.message);
    }
  }

  rl.close();
}

module.exports = { runMenu };
