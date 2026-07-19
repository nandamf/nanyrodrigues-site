const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', (_req, res) => {
  const products = db.prepare('SELECT id, name, description, price, image FROM products WHERE active = 1').all();
  res.json(products);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Produto não encontrado.' });

  const product = db
    .prepare('SELECT id, name, description, price, image FROM products WHERE id = ? AND active = 1')
    .get(id);

  if (!product) return res.status(404).json({ error: 'Produto não encontrado.' });
  res.json(product);
});

module.exports = router;
