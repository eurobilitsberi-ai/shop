const pool = require('./db');

async function getDevices() {
  const [rows] = await pool.query('SELECT * FROM devices');
  return rows;
}

async function getDeviceById(id) {
  const [rows] = await pool.query('SELECT * FROM devices WHERE id = ?', [id]);
  return rows[0];
}

module.exports = { getDevices, getDeviceById };
