const express = require('express');
const { getDevices, getDeviceById } = require('./devices');
const { searchProducts } = require('./products');
const { calculateTotal } = require('./price');
const { version } = require('../package.json');

const app = express();
app.use(express.json());

function sendError(res, status, message) {
  return res.status(status).json({ error: message });
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function sendDbError(res, label, err) {
  console.error(label, err.message);
  return sendError(res, 500, 'Database error');
}

app.get('/', (req, res) => res.send('Hello, shop!'));
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.get('/about', (req, res) => res.send('About'));
app.get('/version', (req, res) => res.json({ version }));

app.get('/products/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (q.length < 2) {
    return sendError(res, 400, 'Query must be at least 2 characters');
  }
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
  const offset = Math.max(Number(req.query.offset) || 0, 0);
  try {
    res.json(await searchProducts(q, { limit, offset }));
  } catch (err) {
    return sendDbError(res, '[api] GET /products/search:', err);
  }
});

app.get('/devices', async (req, res) => {
  try {
    res.json(await getDevices());
  } catch (err) {
    return sendDbError(res, '[api] GET /devices:', err);
  }
});

app.get('/devices/:id', async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Invalid id');
  }
  try {
    const device = await getDeviceById(id);
    if (!device) {
      return sendError(res, 404, 'Not found');
    }
    res.json(device);
  } catch (err) {
    return sendDbError(res, '[api] GET /devices/:id:', err);
  }
});

app.post('/cart/total', (req, res) => {
  const items = req.body && req.body.items;
  if (!Array.isArray(items)) {
    return sendError(res, 400, 'items должен быть массивом');
  }
  try {
    res.json({ total: calculateTotal(items) });
  } catch (err) {
    console.error('[api] POST /cart/total:', err.message);
    return sendError(res, 400, err.message);
  }
});

module.exports = app;
