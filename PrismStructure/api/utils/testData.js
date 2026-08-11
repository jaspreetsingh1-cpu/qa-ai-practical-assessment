const { buildPassword } = require('./password');

function uniqueEmail(prefix = 'john') {
  return `${prefix}.${Date.now()}@doe.example`;
}

function buildUserPayload(overrides = {}) {
  const password = overrides.password || buildPassword();

  return {
    first_name: 'John',
    last_name: 'Doe',
    email: uniqueEmail(),
    password,
    phone: '0987654321',
    dob: '1970-01-01',
    address: {
      street: 'Street 1',
      house_number: '12',
      city: 'City',
      state: 'State',
      country: 'TG',
      postal_code: '1234AA',
    },
    ...overrides,
    password,
  };
}

module.exports = {
  uniqueEmail,
  buildUserPayload,
  buildPassword,
};
