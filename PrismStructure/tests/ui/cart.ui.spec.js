const { expect } = require('@playwright/test');
const { test } = require('../../ui/fixtures/uiFixtures');

test.describe('UI Cart', () => {
  test('UI-TC-05 Add multiple products to cart and update quantity @Regression', async ({
    loggedInUser,
    homePage,
    productPage,
    cartPage,
  }) => {
    await homePage.open();
    await homePage.openFirstProduct();
    await productPage.quantityInput.fill('3');
    await productPage.addToCart();

    await expect(cartPage.cartBadge).toHaveText('3');
    await homePage.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.proceedCheckoutButton).toBeEnabled();
  });
});
