const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Hello, shop!'));

app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.get('/about', (req, res) => res.send('About'));
const { version } = require('../package.json');
app.get('/version', (req, res) => res.json({ version }));
const products = [{ id: 1, name: 'Sample product' }];
app.get('/products', (req, res) => res.json(products));
app.listen(port, () => console.log(`Server on port ${port}`));