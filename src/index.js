const express = require('express');
const pool = require('./db');
const { getDevices, getDeviceById } = require('./devices');
const { calculateTotal } = require('./price');
const { version } = require('../package.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

function sendError(res, status, message) {
  return res.status(status).json({ error: message });
}

app.get('/', (req, res) => res.send('Hello, shop!'));
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.get('/about', (req, res) => res.send('About'));
app.get('/version', (req, res) => res.json({ version }));

app.get('/devices', async (req, res) => {
  try {
    res.json(await getDevices());
  } catch (err) {
    console.error('[api] GET /devices:', err.message);
    return sendError(res, 500, 'Database error');
  }
});

app.get('/devices/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return sendError(res, 400, 'Invalid id');
  }
  try {
    const device = await getDeviceById(id);
    if (!device) {
      return sendError(res, 404, 'Not found');
    }
    res.json(device);
  } catch (err) {
    console.error('[api] GET /devices/:id:', err.message);
    return sendError(res, 500, 'Database error');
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

app.listen(port, () => console.log(`Server on port ${port}`));
