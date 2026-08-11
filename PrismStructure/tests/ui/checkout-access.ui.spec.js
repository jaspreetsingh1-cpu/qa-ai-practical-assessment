const { expect } = require('@playwright/test');
const { test } = require('../../ui/fixtures/uiFixtures');

test.describe('UI Checkout Access', () => {
  test('UI-TC-09 Guest user is prompted to sign in from cart @Regression', async ({
    homePage,
    productPage,
    loginPage,
  }) => {
    await homePage.open();
    await homePage.openFirstProduct();
    await productPage.addToCart(1);
    await homePage.openCart();

    await homePage.signInLink.click();
    await expect(loginPage.page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.emailInput).toBeVisible();
  });
});
