const { expect } = require('@playwright/test');
const { test } = require('../../api/fixtures/apiFixtures');
const { buildUserPayload } = require('../../api/utils/testData');

test.describe('API End-to-End Lifecycle', () => {
  test('API-TC-12 Complete commerce lifecycle: register → login → cart → product → invoice @Smoke @Regression', async ({
    authApi,
    productApi,
    cartApi,
    invoiceApi,
  }) => {
    const user = buildUserPayload();

    const registerResponse = await authApi.register(user);
    expect(registerResponse.status()).toBe(201);

    const loginResponse = await authApi.login(user.email, user.password);
    expect(loginResponse.status()).toBe(200);
    const { access_token: token } = await loginResponse.json();
    expect(token).toBeTruthy();

    const profileResponse = await authApi.getProfile(token);
    expect(profileResponse.status()).toBe(200);
    const profile = await profileResponse.json();
    expect(profile.email).toBe(user.email);

    const productsResponse = await productApi.getProducts(1);
    expect(productsResponse.ok()).toBeTruthy();
    const productsBody = await productsResponse.json();
    const product = productsBody.data[0];

    const cartResponse = await cartApi.createCart();
    expect(cartResponse.status()).toBe(201);
    const { id: cartId } = await cartResponse.json();

    const addItemResponse = await cartApi.addItem(cartId, product.id, 1);
    expect(addItemResponse.status()).toBe(200);

    const getCartResponse = await cartApi.getCart(cartId);
    expect(getCartResponse.status()).toBe(200);
    const cart = await getCartResponse.json();
    expect(cart.id).toBe(cartId);

    const invoiceResponse = await invoiceApi.createInvoice(token, cartId);
    expect([200, 201]).toContain(invoiceResponse.status());
    const invoice = await invoiceResponse.json();
    expect(invoice.invoice_number).toMatch(/^INV-/);
    expect(invoice.total).toBeGreaterThan(0);

    const getInvoiceResponse = await invoiceApi.getInvoice(token, invoice.id);
    expect(getInvoiceResponse.status()).toBe(200);
    const invoiceDetails = await getInvoiceResponse.json();
    expect(invoiceDetails.invoice_number).toBe(invoice.invoice_number);
    expect((invoiceDetails.invoicelines || invoiceDetails.invoice_lines || []).length).toBeGreaterThan(0);
  });
});
