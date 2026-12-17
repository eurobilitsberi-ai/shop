jest.mock('../src/db', () => ({
  query: jest.fn(),
}));

const pool = require('../src/db');
const { getDevices, getDeviceById } = require('../src/devices');

describe('devices', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('getDevices возвращает строки из базы', async () => {
    const rows = [{ id: 1, name: 'Smart Lamp', status: 'on' }];
    pool.query.mockResolvedValue([rows]);

    await expect(getDevices()).resolves.toEqual(rows);
    expect(pool.query).toHaveBeenCalledTimes(1);
  });

  test('getDeviceById возвращает undefined, если устройства нет', async () => {
    pool.query.mockResolvedValue([[]]);

    await expect(getDeviceById(999)).resolves.toBeUndefined();
  });

  test('getDeviceById передаёт id параметром, а не подставляет в SQL', async () => {
    pool.query.mockResolvedValue([[{ id: 7, name: 'Thermostat' }]]);

    await getDeviceById(7);
    const [, params] = pool.query.mock.calls[0];
    expect(params).toEqual([7]);
  });

  test('getDevices пробрасывает ошибку базы', async () => {
    pool.query.mockRejectedValue(new Error('ER_NO_SUCH_TABLE'));

    await expect(getDevices()).rejects.toThrow('ER_NO_SUCH_TABLE');
  });
});