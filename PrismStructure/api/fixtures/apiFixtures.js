const { test: base, expect } = require('@playwright/test');
const { AuthApi } = require('../clients/authApi');
const { ProductApi } = require('../clients/productApi');
const { CartApi } = require('../clients/cartApi');
const { InvoiceApi } = require('../clients/invoiceApi');
const { buildUserPayload } = require('../utils/testData');

const test = base.extend({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  productApi: async ({ request }, use) => {
    await use(new ProductApi(request));
  },
  cartApi: async ({ request }, use) => {
    await use(new CartApi(request));
  },
  invoiceApi: async ({ request }, use) => {
    await use(new InvoiceApi(request));
  },
  registeredUser: async ({ authApi }, use) => {
    const user = buildUserPayload();
    const registerResponse = await authApi.register(user);
    expect(registerResponse.status()).toBe(201);

    const loginResponse = await authApi.login(user.email, user.password);
    expect(loginResponse.status()).toBe(200);

    const loginBody = await loginResponse.json();
    await use({
      ...user,
      token: loginBody.access_token,
    });
  },
});

module.exports = { test };
