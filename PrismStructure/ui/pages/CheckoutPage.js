const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.street = this.byTestId('street');
    this.city = this.byTestId('city');
    this.state = this.byTestId('state');
    this.country = this.byTestId('country');
    this.postalCode = this.byTestId('postal_code');
    this.houseNumber = this.byTestId('house_number');
    this.paymentMethod = this.byTestId('payment-method');
    this.proceedBillingButton = this.byTestId('proceed-3');
    this.confirmButton = this.page.getByRole('button', { name: 'Confirm' });
    this.finishButton = this.byTestId('finish');
  }

  async advanceToBillingStep() {
    const proceedCheckout = this.page.getByRole('button', { name: 'Proceed to checkout' });
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (await this.country.isVisible().catch(() => false)) {
        return;
      }
      if (await proceedCheckout.isVisible().catch(() => false)) {
        await proceedCheckout.click();
      }
    }
    await expect(this.country).toBeVisible();
  }

  async selectFirstValidCountry() {
    const options = this.country.locator('option');
    const count = await options.count();
    for (let index = 0; index < count; index += 1) {
      const value = await options.nth(index).getAttribute('value');
      if (value) {
        await this.country.selectOption(value);
        return value;
      }
    }
    throw new Error('No valid country option found');
  }

  async fillBillingAddress(address) {
    await this.advanceToBillingStep();
    await this.selectFirstValidCountry();
    await this.postalCode.fill(address.postalCode);
    await this.houseNumber.fill(address.houseNumber);
    await this.houseNumber.press('Tab');
    await expect(this.street).not.toHaveValue('', { timeout: 15000 });
    if ((await this.city.inputValue()) === '') {
      await this.city.fill(address.city);
    }
    if ((await this.state.inputValue()) === '') {
      await this.state.fill(address.state);
    }
  }

  async proceedToPayment() {
    await expect(this.proceedBillingButton).toBeEnabled({ timeout: 15000 });
    await this.proceedBillingButton.click();
    await expect(this.paymentMethod).toBeVisible();
  }

  async selectCashOnDelivery() {
    await this.paymentMethod.selectOption('cash-on-delivery');
  }

  async confirmInvoiceTwice() {
    await this.confirmButton.click();
    await expect(this.page.getByText('Payment was successful')).toBeVisible({ timeout: 15000 });
    await this.page.waitForTimeout(1500);
    await this.confirmButton.click();
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { CheckoutPage };
