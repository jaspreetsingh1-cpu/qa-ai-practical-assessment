const API_BASE_URL = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';
const DEFAULT_PASSWORD = 'SuperSecure@123';
const SEED_USER = { email: 'customer2@practicesoftwaretesting.com', password: 'welcome01' };
const BILLING_ADDRESS = {
  billing_street: 'Zoey Shore',
  billing_city: 'Hesselbury',
  billing_state: 'Florida',
  billing_country: 'TG',
  billing_postal_code: '1234AA',
};
module.exports = { API_BASE_URL, DEFAULT_PASSWORD, SEED_USER, BILLING_ADDRESS };
