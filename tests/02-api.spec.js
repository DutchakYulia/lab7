import { expect, request, test } from '@playwright/test';
import { startApiServer } from './helpers/testServer.js';

test.describe('API tests migrated to Playwright request context', () => {
  let apiServer;
  let api;

  test.beforeAll(async () => {
    apiServer = await startApiServer();
    api = await request.newContext({ baseURL: apiServer.baseURL });
  });

  test.afterAll(async () => {
    await api.dispose();
    await apiServer.close();
  });

  test('gets product list', async () => {
    const response = await api.get('/products');
    const products = await response.json();

    expect(response.ok()).toBeTruthy();
    expect(products).toHaveLength(3);
    expect(products[0]).toEqual(
      expect.objectContaining({
        id: 1,
        name: 'Mechanical Keyboard',
        price: 120,
      }),
    );
  });

  test('gets one product by id', async () => {
    const response = await api.get('/products/2');
    const product = await response.json();

    await expect(response).toBeOK();
    expect(product).toEqual(
      expect.objectContaining({
        id: 2,
        name: 'USB-C Hub',
      }),
    );
  });

  test('creates an order', async () => {
    const response = await api.post('/orders', {
      data: {
        total: 165,
        items: [
          { id: 1, quantity: 1 },
          { id: 2, quantity: 1 },
        ],
      },
    });
    const order = await response.json();

    expect(response.status()).toBe(201);
    expect(order).toMatchObject({
      id: 101,
      status: 'created',
      total: 165,
    });
  });
});
