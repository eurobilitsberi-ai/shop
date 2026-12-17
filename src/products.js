const pool = require('./db');

async function getProducts() {
  const [rows] = await pool.query('SELECT id, name, price, category_id FROM products');
  return rows;
}

async function getProductById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, price, category_id FROM products WHERE id = ?',
    [id]
  );
  return rows[0];
}

async function searchProducts(q, { limit = 50, offset = 0 } = {}) {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.price, p.category_id, c.name AS category
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.name LIKE ?
     ORDER BY p.id
     LIMIT ? OFFSET ?`,
    [`%${q}%`, limit, offset]
  );
  return rows;
}

module.exports = { getProducts, getProductById, searchProducts };
