const { expect } = require('@playwright/test');
const { test } = require('../../api/fixtures/apiFixtures');

test.describe('API Invoice', () => {
  test('API-TC-07 Generate invoice with COD payment @Regression', async ({ productApi, cartApi, invoiceApi, registeredUser }) => {
    const productsResponse = await productApi.getProducts(1);
    const productsBody = await productsResponse.json();
    const productId = productsBody.data[0].id;

    const cartResponse = await cartApi.createCart();
    const cartBody = await cartResponse.json();
    await cartApi.addItem(cartBody.id, productId, 1);

    const invoiceResponse = await invoiceApi.createInvoice(registeredUser.token, cartBody.id);
    expect([200, 201]).toContain(invoiceResponse.status());
    const invoiceBody = await invoiceResponse.json();
    expect(invoiceBody.invoice_number).toMatch(/^INV-/);
    expect(invoiceBody.total).toBeGreaterThan(0);
    expect(invoiceBody.id).toBeTruthy();

    const getInvoiceResponse = await invoiceApi.getInvoice(registeredUser.token, invoiceBody.id);
    expect(getInvoiceResponse.status()).toBe(200);
    const getInvoiceBody = await getInvoiceResponse.json();
    expect(getInvoiceBody.invoice_number).toBe(invoiceBody.invoice_number);
    expect((getInvoiceBody.invoicelines || getInvoiceBody.invoice_lines || []).length).toBeGreaterThan(0);

    const listResponse = await invoiceApi.listInvoices(registeredUser.token);
    expect(listResponse.status()).toBe(200);
    const listBody = await listResponse.json();
    const invoiceNumbers = listBody.data.map((invoice) => invoice.invoice_number);
    expect(invoiceNumbers).toContain(invoiceBody.invoice_number);
  });
});
