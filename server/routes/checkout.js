const express = require('express');
const crypto = require('crypto');
const { z } = require('zod');
const db = require('../db');
const { createCheckout } = require('../sumup');

const router = express.Router();

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        qty: z.number().int().positive().max(50)
      })
    )
    .min(1)
    .max(50),
  customer: z.object({
    name: z.string().trim().min(1).max(200),
    email: z.string().trim().email().max(200),
    phone: z.string().trim().max(50).optional().default('')
  })
});

router.post('/', async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Dados do pedido inválidos.' });
  }

  const { items, customer } = parsed.data;

  const products = db
    .prepare(`SELECT id, name, price FROM products WHERE id IN (${items.map(() => '?').join(',')}) AND active = 1`)
    .all(items.map((i) => i.productId));

  const productById = new Map(products.map((p) => [p.id, p]));
  const missing = items.find((i) => !productById.has(i.productId));
  if (missing) {
    return res.status(400).json({ error: 'Um dos produtos do carrinho não está mais disponível.' });
  }

  const orderId = crypto.randomUUID();
  const lineItems = items.map((item) => {
    const product = productById.get(item.productId);
    return { ...item, name: product.name, unitPrice: product.price };
  });
  const total = lineItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const insertOrder = db.prepare(`
    INSERT INTO orders (id, customer_name, customer_email, customer_phone, total, status)
    VALUES (@id, @name, @email, @phone, @total, 'pending')
  `);
  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, unit_price, qty)
    VALUES (@orderId, @productId, @name, @unitPrice, @qty)
  `);

  const persistOrder = db.transaction(() => {
    insertOrder.run({
      id: orderId,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      total
    });
    for (const item of lineItems) {
      insertItem.run({ orderId, productId: item.productId, name: item.name, unitPrice: item.unitPrice, qty: item.qty });
    }
  });
  persistOrder();

  try {
    const redirectBase = process.env.SUMUP_REDIRECT_BASE_URL || `${req.protocol}://${req.get('host')}`;
    const checkout = await createCheckout({
      orderId,
      amount: Number(total.toFixed(2)),
      redirectUrl: `${redirectBase}/pedido/${orderId}`
    });

    db.prepare('UPDATE orders SET sumup_checkout_id = ?, updated_at = datetime(\'now\') WHERE id = ?').run(
      checkout.id,
      orderId
    );

    res.json({ orderId, hostedCheckoutUrl: checkout.hosted_checkout_url });
  } catch (error) {
    db.prepare('UPDATE orders SET status = \'failed\', updated_at = datetime(\'now\') WHERE id = ?').run(orderId);
    res.status(502).json({ error: error.message || 'Não foi possível iniciar o pagamento.' });
  }
});

module.exports = router;
