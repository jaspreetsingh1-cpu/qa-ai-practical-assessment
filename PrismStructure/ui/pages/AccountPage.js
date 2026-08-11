const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class AccountPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/account';
    this.heading = this.page.getByRole('heading', { name: 'My account' });
    this.userMenu = this.byTestId('nav-menu');
    this.myProfileLink = this.byTestId('nav-my-profile');
    this.myInvoicesLink = this.byTestId('nav-my-invoices');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/account/);
    await expect(this.heading).toBeVisible();
  }

  async expectSignedInAs(displayName) {
    await expect(this.userMenu).toContainText(displayName);
  }

  async openProfile() {
    await this.userMenu.click();
    await this.myProfileLink.click();
    await expect(this.page.getByTestId('email')).not.toHaveValue('', { timeout: 15000 });
  }

  async openInvoices() {
    await this.userMenu.click();
    await this.myInvoicesLink.click();
  }
}

module.exports = { AccountPage };
