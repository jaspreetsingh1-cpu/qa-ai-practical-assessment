const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.proceedCheckoutButton = this.page.getByRole('button', { name: 'Proceed to checkout' });
    this.cartBadge = this.byTestId('cart-quantity');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/checkout/);
  }

  async proceedToCheckout() {
    await this.proceedCheckoutButton.click();
  }

  async expectCartCount(count) {
    await expect(this.cartBadge).toHaveText(String(count));
  }
}

module.exports = { CartPage };
