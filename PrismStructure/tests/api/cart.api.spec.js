const { expect } = require('@playwright/test');
const { test } = require('../../api/fixtures/apiFixtures');

test.describe('API Cart', () => {
  test('API-TC-04 Create cart @Smoke @Regression', async ({ cartApi }) => {
    const cartResponse = await cartApi.createCart();
    expect(cartResponse.status()).toBe(201);
    const cartBody = await cartResponse.json();
    expect(cartBody.id).toBeTruthy();
  });

  test('API-TC-04b Create cart and add product @Regression', async ({ productApi, cartApi }) => {
    const productsResponse = await productApi.getProducts(1);
    expect(productsResponse.ok()).toBeTruthy();
    const productsBody = await productsResponse.json();
    const productId = productsBody.data[0].id;

    const cartResponse = await cartApi.createCart();
    expect(cartResponse.status()).toBe(201);
    const cartBody = await cartResponse.json();
    expect(cartBody.id).toBeTruthy();

    const addItemResponse = await cartApi.addItem(cartBody.id, productId, 2);
    expect(addItemResponse.status()).toBe(200);
    const addItemBody = await addItemResponse.json();
    expect(addItemBody.result).toBe('item added or updated');
  });

  test('API-TC-06 Validate cart contents after add/update @Regression', async ({ productApi, cartApi }) => {
    const productsResponse = await productApi.getProducts(1);
    const productsBody = await productsResponse.json();
    const productId = productsBody.data[0].id;

    const cartResponse = await cartApi.createCart();
    const cartBody = await cartResponse.json();

    await cartApi.addItem(cartBody.id, productId, 2);

    const getCartResponse = await cartApi.getCart(cartBody.id);
    expect(getCartResponse.status()).toBe(200);
    const getCartBody = await getCartResponse.json();
    expect(getCartBody.id).toBe(cartBody.id);

    const updateResponse = await cartApi.updateQuantity(cartBody.id, productId, 3);
    expect(updateResponse.status()).toBe(200);
    const updateBody = await updateResponse.json();
    expect(updateBody.success ?? updateBody.result).toBeTruthy();
  });

  test('API-TC-11 Get cart with invalid id returns not found @Regression', async ({ cartApi }) => {
    const response = await cartApi.getCart('invalid-cart-id-00000');
    expect([404, 422]).toContain(response.status());
  });
});
