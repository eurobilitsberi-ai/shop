const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

describe('Shop API (Supertest + shop_test)', () => {
  beforeAll(async () => {
    await pool.query('SET FOREIGN_KEY_CHECKS = 0');
    await pool.query('TRUNCATE TABLE devices');
    await pool.query('TRUNCATE TABLE products');
    await pool.query('TRUNCATE TABLE categories');
    await pool.query('SET FOREIGN_KEY_CHECKS = 1');

    await pool.query(
      "INSERT INTO devices (name, type, status, user_id, room) VALUES ('Smart Lamp', 'lamp', 'on', 1, 'living'), ('Router', 'network', 'off', 1, 'hall')"
    );
    await pool.query("INSERT INTO categories (id, name) VALUES (1, 'Books')");
    await pool.query(
      "INSERT INTO products (name, price, category_id) VALUES ('Clean Code', 1200.50, 1), ('Refactoring', 1500.00, 1)"
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  test('GET /health возвращает 200 и status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /devices возвращает список из 2 устройств', async () => {
    const res = await request(app).get('/devices');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0].name).toBe('Smart Lamp');
  });

  test('GET /devices/1 возвращает первое устройство', async () => {
    const res = await request(app).get('/devices/1');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  test('GET /devices/999 возвращает 404 для несуществующего id', async () => {
    const res = await request(app).get('/devices/999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /devices/abc возвращает 400 для нечислового id', async () => {
    const res = await request(app).get('/devices/abc');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('POST /cart/total считает сумму со скидкой и отклоняет кривую цену', async () => {
    const okRes = await request(app)
      .post('/cart/total')
      .send({ items: [{ price: '450.00', quantity: 2 }] });
    expect(okRes.status).toBe(200);
    expect(okRes.body.total).toBe(810);

    const badRes = await request(app)
      .post('/cart/total')
      .send({ items: [{ price: '1 200,50', quantity: 1 }] });
    expect(badRes.status).toBe(400);
    expect(badRes.body).toHaveProperty('error');
  });

  test('GET /products/search возвращает товары с названием категории через JOIN', async () => {
    const res = await request(app).get('/products/search?q=Clean');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].category).toBe('Books');
  });

  test('GET /products/search возвращает 400 для слишком короткого запроса q', async () => {
    const res = await request(app).get('/products/search?q=C');
    expect(res.status).toBe(400);
  });
});