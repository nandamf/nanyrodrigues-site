const SUMUP_API_BASE = 'https://api.sumup.com';

function getConfig() {
  const apiKey = process.env.SUMUP_API_KEY;
  const merchantCode = process.env.SUMUP_MERCHANT_CODE;
  if (!apiKey || !merchantCode) {
    throw new Error('SUMUP_API_KEY e SUMUP_MERCHANT_CODE precisam estar configurados no .env.');
  }
  return { apiKey, merchantCode };
}

async function createCheckout({ orderId, amount, redirectUrl }) {
  const { apiKey, merchantCode } = getConfig();

  const response = await fetch(`${SUMUP_API_BASE}/v0.1/checkouts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      checkout_reference: orderId,
      amount,
      currency: 'BRL',
      merchant_code: merchantCode,
      hosted_checkout: { enabled: true },
      redirect_url: redirectUrl
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Falha ao criar checkout na SumUp.');
  }
  return data;
}

async function getCheckout(checkoutId) {
  const { apiKey } = getConfig();

  const response = await fetch(`${SUMUP_API_BASE}/v0.1/checkouts/${checkoutId}`, {
    headers: { Authorization: `Bearer ${apiKey}` }
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Falha ao consultar checkout na SumUp.');
  }
  return data;
}

module.exports = { createCheckout, getCheckout };
