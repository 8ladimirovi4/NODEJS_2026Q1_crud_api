import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { buildApp } from '../app.js';
import { clearProducts } from '../db/products.js';
import type { Product } from '../types/product.js';

const mockProduct = {
  name: 'product1',
  description: 'headphones',
  price: 129.99,
  category: 'electronics',
  inStock: true,
};

/** Node.js `randomUUID()` produces UUID v4 */
const UUID_V4_REGEX = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;

void test('GET / expected not found message', async (t: TestContext) => {
  const app = await buildApp({ logger: false });
  t.after(async () => {
    await app.close();
  });

  const response = await app.inject({
    method: 'GET',
    url: '/',
  });

  assert.strictEqual(response.statusCode, 404);
});

void test('GET /api/products — empty list', async (t: TestContext) => {
  await clearProducts();

  const app = await buildApp({ logger: false });
  t.after(async () => {
    await app.close();
  });

  const response = await app.inject({
    method: 'GET',
    url: '/api/products',
  });

  assert.strictEqual(response.statusCode, 200);
  assert.deepStrictEqual(JSON.parse(response.payload), []);
});

void test('POST /api/products — newly created record in response', async (t: TestContext) => {
  const app = await buildApp({ logger: false });
  t.after(async () => {
    await clearProducts();
    await app.close();
  });

  const response = await app.inject({
    method: 'POST',
    url: '/api/products',
    payload: mockProduct,
  });

  assert.strictEqual(response.statusCode, 201);

  const body = JSON.parse(response.payload) as Product;

  assert.match(body.id, UUID_V4_REGEX);
  assert.deepStrictEqual(body, { id: body.id, ...mockProduct });
});
void test('GET /api/products/:productId — return product', async (t: TestContext) => {
  await clearProducts();

  const app = await buildApp({ logger: false });
  t.after(async () => {
    await clearProducts();
    await app.close();
  });

  const postResponse = await app.inject({
    method: 'POST',
    url: '/api/products',
    payload: mockProduct,
  });

  assert.strictEqual(postResponse.statusCode, 201);

  const created = JSON.parse(postResponse.payload) as Product;

  assert.match(created.id, UUID_V4_REGEX);

  const getResponse = await app.inject({
    method: 'GET',
    url: `/api/products/${created.id}`,
  });

  assert.strictEqual(getResponse.statusCode, 200);

  const body = JSON.parse(getResponse.payload) as Product;

  assert.deepStrictEqual(body, created);
});
