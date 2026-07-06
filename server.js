const http = require('http');
const fs = require('fs');
const path = require('path');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;

  const content = fs.readFileSync(filePath, 'utf8');
  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) return;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = value.replace(/^['"]|['"]$/g, '');
    }
  });
}

loadEnvFile(path.join(__dirname, '.env.local'));

const port = Number(process.env.PORT || 3001);
const accessToken = process.env.MP_ACCESS_TOKEN;

const server = http.createServer(async (req, res) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers);
    res.end();
    return;
  }

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json', ...headers });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/create_preference') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');

        if (!accessToken) {
          res.writeHead(500, { 'Content-Type': 'application/json', ...headers });
          res.end(JSON.stringify({ error: 'MP_ACCESS_TOKEN not configured' }));
          return;
        }

        const items = Array.isArray(payload.items) ? payload.items : [];
        const preferenceBody = {
          items: items.map((item) => ({
            title: item.title || item.name || 'Produto',
            quantity: Number(item.quantity || 1),
            unit_price: Number(item.unit_price || item.price || 0),
            currency_id: 'BRL'
          }))
        };

        const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(preferenceBody)
        });

        const data = await response.json();

        res.writeHead(response.status, { 'Content-Type': 'application/json', ...headers });
        res.end(JSON.stringify({
          id: data.id || null,
          init_point: data.init_point || null,
          error: data.message || null
        }));
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json', ...headers });
        res.end(JSON.stringify({ error: error.message }));
      }
    });

    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json', ...headers });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`Mercado Pago proxy running on http://localhost:${port}`);
});
