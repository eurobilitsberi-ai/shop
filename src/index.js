const pool = require('./db');
const { getDevices, getDeviceById } = require('./devices');
const express = require('express');


const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Hello, shop!'));

app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.get('/about', (req, res) => res.send('About'));
const { version } = require('../package.json');
app.get('/devices', async (req, res) => {
  try {
    res.json(await getDevices());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/devices/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const device = await getDeviceById(id);
    if (!device) return res.status(404).json({ error: 'Not found' });
    res.json(device);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/version', (req, res) => res.json({ version }));
app.listen(port, () => console.log(`Server on port ${port}`));
const { calculateTotal } = require('./price');

app.use(express.json());

app.post('/cart/total', (req, res) => {
  const items = req.body && req.body.items;
  if (!Array.isArray(items)) {
    return res.status(400).json({ error: 'items должен быть массивом' });
  }
  try {
    res.json({ total: calculateTotal(items) });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});
