const express = require('express');
const db = require('../db');
const requireAdmin = require('../middleware/requireAdmin');
const { getCheckout } = require('../sumup');

const router = express.Router();

const SUMUP_STATUS_MAP = {
  PAID: 'paid',
  FAILED: 'failed',
  EXPIRED: 'failed'
};

router.get('/:id/status', async (req, res) => {
  let order = db
    .prepare('SELECT id, status, total, sumup_checkout_id, created_at FROM orders WHERE id = ?')
    .get(req.params.id);
  if (!order) return res.status(404).json({ error: 'Pedido não encontrado.' });

  if (order.status === 'pending' && order.sumup_checkout_id) {
    try {
      const checkout = await getCheckout(order.sumup_checkout_id);
      const nextStatus = SUMUP_STATUS_MAP[checkout.status];
      if (nextStatus && nextStatus !== order.status) {
        db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(nextStatus, order.id);
        order = { ...order, status: nextStatus };
      }
    } catch {
      // Se a consulta à SumUp falhar, devolve o status já conhecido; o webhook cobre esse caso depois.
    }
  }

  res.json({ id: order.id, status: order.status, total: order.total, created_at: order.created_at });
});

router.get('/admin/all', requireAdmin, (_req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  const itemsStmt = db.prepare('SELECT product_name, unit_price, qty FROM order_items WHERE order_id = ?');
  const withItems = orders.map((order) => ({ ...order, items: itemsStmt.all(order.id) }));
  res.json(withItems);
});

module.exports = router;
