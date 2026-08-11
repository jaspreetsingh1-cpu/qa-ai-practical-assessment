const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InvoicesPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = this.page.getByRole('heading', { name: /invoices/i });
    this.invoiceRows = this.page.locator('table tbody tr');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async expectInvoiceVisible(invoiceNumber) {
    await expect(this.page.getByText(invoiceNumber)).toBeVisible();
  }

  async expectAtLeastOneInvoice() {
    await expect
      .poll(async () => this.invoiceRows.count(), { timeout: 30000 })
      .toBeGreaterThan(0);
    await expect(this.invoiceRows.first()).toContainText(/INV-/);
  }
}

module.exports = { InvoicesPage };
