const { expect } = require('@playwright/test');
const { test } = require('../../ui/fixtures/uiFixtures');

test.describe('UI Catalog', () => {
  test('UI-TC-04 Browse products and open product detail @Smoke @Regression', async ({
    homePage,
    productPage,
  }) => {
    await homePage.open();
    await homePage.openFirstProduct();
    await expect(productPage.productName).toBeVisible();
    await expect(productPage.page.getByText(/\$\d+\.\d{2}/)).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();
  });
});
