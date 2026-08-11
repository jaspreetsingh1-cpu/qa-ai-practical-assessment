const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/auth/register';
    this.firstName = this.byTestId('first-name');
    this.lastName = this.byTestId('last-name');
    this.dateOfBirth = this.byTestId('dob');
    this.street = this.byTestId('street');
    this.houseNumber = this.byTestId('house_number');
    this.postalCode = this.byTestId('postal_code');
    this.city = this.byTestId('city');
    this.state = this.byTestId('state');
    this.country = this.byTestId('country');
    this.phone = this.byTestId('phone');
    this.email = this.byTestId('email');
    this.password = this.byTestId('password');
    this.submitButton = this.byTestId('register-submit');
  }

  async open() {
    await this.goto(this.path);
    await expect(this.firstName).toBeVisible();
  }

  async fillForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.dateOfBirth.fill(data.dateOfBirth);
    await this.street.fill(data.street);
    await this.houseNumber.fill(data.houseNumber);
    await this.postalCode.fill(data.postalCode);
    await this.city.fill(data.city);
    await this.state.fill(data.state);
    await this.country.selectOption(data.country);
    await this.phone.fill(data.phone);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
  }

  async register(data) {
    await this.fillForm(data);
    await this.submitButton.click();
  }
}

module.exports = { RegisterPage };
