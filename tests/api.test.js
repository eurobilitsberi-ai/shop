const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

describe('Shop API (Supertest + shop_test)', () => {
  beforeAll(async () => {
    await pool.query('TRUNCATE TABLE devices');
    await pool.query("INSERT INTO devices (name, type, status, user_id, room) VALUES ('Smart Lamp', 'lamp', 'on', 1, 'living'), ('Router', 'network', 'off', 1, 'hall')");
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
});
