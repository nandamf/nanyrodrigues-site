const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local'), quiet: true });

const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');

const db = require('./db');
const SqliteSessionStore = require('./sessionStore');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const checkoutRoutes = require('./routes/checkout');
const orderRoutes = require('./routes/orders');
const webhookRoutes = require('./routes/webhooks');

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3001);

if (isProduction) app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: isProduction ? process.env.SUMUP_REDIRECT_BASE_URL : 'http://localhost:5173',
    credentials: true
  })
);
app.use(express.json());

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error('SESSION_SECRET precisa estar definido no .env.');
}

app.use(
  session({
    store: new SqliteSessionStore(),
    name: 'connect.sid',
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 8
    }
  })
);

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });
const checkoutLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/checkout', checkoutLimiter, checkoutRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/webhooks', webhookRoutes);

function bootstrapAdmin() {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM admins').get();
  if (count > 0) return;

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const passwordHash = bcrypt.hashSync(password, 12);
  db.prepare('INSERT INTO admins (email, password_hash) VALUES (?, ?)').run(email.toLowerCase(), passwordHash);
  console.log(`Admin inicial criado para ${email}.`);
}

bootstrapAdmin();

if (isProduction) {
  const distDir = path.join(__dirname, '..', 'dist');
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port} (${isProduction ? 'produção' : 'desenvolvimento'})`);
});
