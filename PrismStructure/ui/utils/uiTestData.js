const { buildPassword } = require('../../api/utils/password');

function uniqueEmail(prefix = 'john') {
  return `${prefix}.${Date.now()}@doe.example`;
}

function buildRegistrationData(overrides = {}) {
  const password = overrides.password || buildPassword();

  return {
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '1970-01-01',
    street: 'Street 1',
    houseNumber: '12',
    postalCode: '1234AA',
    city: 'City',
    state: 'State',
    country: 'TG',
    phone: '0987654321',
    email: uniqueEmail(),
    password,
    ...overrides,
    password,
  };
}

module.exports = {
  uniqueEmail,
  buildRegistrationData,
};
