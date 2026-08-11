const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.addToCartButton = this.byTestId('add-to-cart');
    this.quantityInput = this.byTestId('quantity');
    this.productName = this.page.getByRole('heading', { level: 1 });
    this.productPrice = this.page.locator('h1').locator('..').getByText(/\$\d+\.\d{2}/);
  }

  async addToCart(quantity = 1) {
    if (quantity > 1) {
      await this.quantityInput.fill(String(quantity));
    }
    await this.addToCartButton.click();
    await this.page.waitForTimeout(500);
  }

  async getProductName() {
    return this.productName.innerText();
  }
}

module.exports = { ProductPage };
