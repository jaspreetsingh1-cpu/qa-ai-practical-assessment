const { expect } = require('@playwright/test');
const { test } = require('../../ui/fixtures/uiFixtures');
const { BILLING_ADDRESS } = require('../../ui/config/env');

test.describe('UI Checkout', () => {
  test('UI-TC-06 Complete checkout with Cash on Delivery @Smoke @Regression', async ({
    loggedInUser,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    await homePage.open();
    await homePage.openProductByName('Claw Hammer');
    await productPage.addToCart(1);
    await homePage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillBillingAddress(BILLING_ADDRESS);
    await checkoutPage.proceedToPayment();
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.confirmInvoiceTwice();

    await expect(checkoutPage.page.getByText('Payment was successful')).toBeVisible();
  });

  test('UI-TC-07 View generated invoice under My Invoices @Regression', async ({
    loggedInUser,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
    accountPage,
    invoicesPage,
  }) => {
    await homePage.open();
    await homePage.openProductByName('Claw Hammer');
    await productPage.addToCart(1);
    await homePage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillBillingAddress(BILLING_ADDRESS);
    await checkoutPage.proceedToPayment();
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.confirmInvoiceTwice();

    await accountPage.openInvoices();
    await invoicesPage.expectLoaded();
    await invoicesPage.expectAtLeastOneInvoice();
  });
});
