const pool = require('./db');

async function getProducts() {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.price, p.category_id, c.name AS category
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     ORDER BY p.id
     LIMIT 100`
  );
  return rows;
}

async function getProductById(id) {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.price, p.category_id, c.name AS category
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0];
}

async function searchProducts(q) {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.price, p.category_id, c.name AS category
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.name LIKE ?
     ORDER BY p.id
     LIMIT 100`,
    [`%${q}%`]
  );
  return rows;
}module.exports = { getProducts, getProductById, searchProducts };
