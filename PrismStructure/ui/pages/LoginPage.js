const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/auth/login';
    this.emailInput = this.byTestId('email');
    this.passwordInput = this.byTestId('password');
    this.submitButton = this.byTestId('login-submit');
    this.loginError = this.byTestId('login-error');
  }

  async open() {
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
    await expect(this.emailInput).toBeVisible();
  }

  async login(email, password, { waitForAccount = true } = {}) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    if (waitForAccount) {
      await expect(this.page).toHaveURL(/\/account/, { timeout: 30000 });
    }
  }
}

module.exports = { LoginPage };
