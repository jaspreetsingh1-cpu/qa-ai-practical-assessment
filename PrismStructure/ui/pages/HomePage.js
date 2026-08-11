const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = this.byTestId('search-query');
    this.searchButton = this.byTestId('search-submit');
    this.cartLink = this.byTestId('nav-cart');
    this.signInLink = this.byTestId('nav-sign-in');
    this.productLinks = this.page.locator('a[data-test^="product-"]');
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.searchInput).toBeVisible();
  }

  async searchProduct(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async openFirstProduct() {
    await expect(this.productLinks.first()).toBeVisible();
    await this.productLinks.first().click();
  }

  async openProductByIndex(index) {
    await expect(this.productLinks.nth(index)).toBeVisible();
    await this.productLinks.nth(index).click();
  }

  async openProductByName(name) {
    await this.searchProduct(name);
    await this.page.getByRole('link', { name }).first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { HomePage };
