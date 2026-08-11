const UI_BASE_URL = process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com';
const SEED_USER = {
  email: 'customer2@practicesoftwaretesting.com',
  password: 'welcome01',
  displayName: 'Jack Howe',
  firstName: 'Jack',
  lastName: 'Howe',
};
const DEFAULT_PASSWORD = 'SuperSecure@123';
const BILLING_ADDRESS = {
  street: 'Test street 98',
  city: 'Vienna',
  state: 'Illinois',
  country: 'TG',
  postalCode: '44000',
  houseNumber: '98',
};

module.exports = {
  UI_BASE_URL,
  SEED_USER,
  DEFAULT_PASSWORD,
  BILLING_ADDRESS,
};
