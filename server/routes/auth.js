const express = require('express');
const bcrypt = require('bcrypt');
const { z } = require('zod');
const db = require('../db');

const router = express.Router();

const credentialsSchema = z.object({
  email: z.string().trim().email().max(200),
  password: z.string().min(1).max(200)
});

router.post('/login', (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Email ou senha inválidos.' });
  }

  const { email, password } = parsed.data;
  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(email.toLowerCase());

  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Email ou senha inválidos.' });
  }

  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ error: 'Falha ao criar sessão.' });
    req.session.adminId = admin.id;
    res.json({ email: admin.email });
  });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ ok: true });
  });
});

router.get('/me', (req, res) => {
  if (!req.session || !req.session.adminId) {
    return res.status(401).json({ error: 'Não autenticado.' });
  }
  const admin = db.prepare('SELECT email FROM admins WHERE id = ?').get(req.session.adminId);
  if (!admin) return res.status(401).json({ error: 'Não autenticado.' });
  res.json({ email: admin.email });
});

module.exports = router;
