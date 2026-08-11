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
});
