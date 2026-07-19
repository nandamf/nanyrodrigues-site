// Cria ou redefine a senha da conta de admin. Uso:
//   npm run admin:reset-password -- --email=admin@exemplo.com --password=SenhaForte123
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local'), quiet: true });

const bcrypt = require('bcrypt');
const db = require('./db');

function parseArgs() {
  const args = {};
  for (const arg of process.argv.slice(2)) {
    const match = arg.match(/^--([^=]+)=(.*)$/);
    if (match) args[match[1]] = match[2];
  }
  return args;
}

const { email, password } = parseArgs();

if (!email || !password) {
  console.error('Uso: npm run admin:reset-password -- --email=admin@exemplo.com --password=SenhaForte123');
  process.exit(1);
}

if (password.length < 8) {
  console.error('A senha precisa ter pelo menos 8 caracteres.');
  process.exit(1);
}

const passwordHash = bcrypt.hashSync(password, 12);
const normalizedEmail = email.toLowerCase();

const existing = db.prepare('SELECT id FROM admins WHERE email = ?').get(normalizedEmail);
if (existing) {
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(passwordHash, existing.id);
  console.log(`Senha atualizada para ${normalizedEmail}.`);
} else {
  db.prepare('INSERT INTO admins (email, password_hash) VALUES (?, ?)').run(normalizedEmail, passwordHash);
  console.log(`Admin ${normalizedEmail} criado.`);
}
