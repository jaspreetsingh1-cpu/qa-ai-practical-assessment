const { expect } = require('@playwright/test');
const { test } = require('../../api/fixtures/apiFixtures');

test.describe('API Products', () => {
  test('API-TC-05 Fetch products list @Smoke @Regression', async ({ productApi }) => {
    const response = await productApi.getProducts(1);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.current_page).toBe(1);
    expect(body.total).toBeGreaterThan(0);
    const firstProduct = body.data[0];
    expect(firstProduct.id).toBeTruthy();
    expect(firstProduct.name).toBeTruthy();
    expect(firstProduct.price).toBeGreaterThanOrEqual(0);
  });

  test('API-TC-05b Fetch single product by id @Regression', async ({ productApi }) => {
    const listResponse = await productApi.getProducts(1);
    const listBody = await listResponse.json();
    const productId = listBody.data[0].id;

    const response = await productApi.getProductById(productId);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(productId);
    expect(body.name).toBeTruthy();
    expect(body.price).toBeGreaterThanOrEqual(0);
  });
});
