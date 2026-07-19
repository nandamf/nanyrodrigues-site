const express = require('express');
const db = require('../db');
const { getCheckout } = require('../sumup');

const router = express.Router();

const SUMUP_STATUS_MAP = {
  PAID: 'paid',
  FAILED: 'failed',
  EXPIRED: 'failed'
};

router.post('/sumup', async (req, res) => {
  const checkoutId = req.body && req.body.id;
  if (!checkoutId) return res.status(400).json({ error: 'Payload inválido.' });

  try {
    // Nunca confiar no status enviado no payload do webhook — sempre revalidar
    // diretamente na API da SumUp antes de marcar um pedido como pago.
    const checkout = await getCheckout(checkoutId);
    const nextStatus = SUMUP_STATUS_MAP[checkout.status];

    if (nextStatus) {
      db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE sumup_checkout_id = ?").run(
        nextStatus,
        checkoutId
      );
    }

    res.status(200).json({ ok: true });
  } catch (error) {
    res.status(502).json({ error: error.message || 'Falha ao processar webhook.' });
  }
});

module.exports = router;
