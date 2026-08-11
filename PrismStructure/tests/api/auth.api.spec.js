const { expect } = require('@playwright/test');
const { test } = require('../../api/fixtures/apiFixtures');
const { buildUserPayload } = require('../../api/utils/testData');

test.describe('API Authentication', () => {
  test('API-TC-01 Register new user with valid payload @Smoke @Regression', async ({ authApi }) => {
    const user = buildUserPayload();
    const response = await authApi.register(user);
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.email).toBe(user.email);
    expect(body.first_name).toBe(user.first_name);
    expect(body.last_name).toBe(user.last_name);
    expect(body.id).toBeTruthy();
  });

  test('API-TC-02 Login and obtain bearer token @Smoke @Regression', async ({ authApi }) => {
    const user = buildUserPayload();
    const registerResponse = await authApi.register(user);
    expect(registerResponse.ok()).toBeTruthy();
    const loginResponse = await authApi.login(user.email, user.password);
    expect(loginResponse.status()).toBe(200);
    const body = await loginResponse.json();
    expect(body.access_token).toBeTruthy();
    expect(body.token_type.toLowerCase()).toBe('bearer');
    expect(body.expires_in).toBeGreaterThan(0);
  });

  test('API-TC-03 Get authenticated user profile @Smoke @Regression', async ({ authApi, registeredUser }) => {
    const response = await authApi.getProfile(registeredUser.token);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.email).toBe(registeredUser.email);
    expect(body.first_name).toBe(registeredUser.first_name);
    expect(body.last_name).toBe(registeredUser.last_name);
    expect(body.id).toBeTruthy();
  });

  test('API-TC-08 Login with invalid credentials @Regression', async ({ authApi }) => {
    const response = await authApi.login('invalid.user@doe.example', 'WrongPassword@99');
    expect([401, 422, 423]).toContain(response.status());
    const body = await response.json();
    expect(body.access_token).toBeUndefined();
  });

  test('API-TC-09 Register with duplicate email @Regression', async ({ authApi }) => {
    const user = buildUserPayload();
    const firstResponse = await authApi.register(user);
    expect(firstResponse.status()).toBe(201);

    const duplicateResponse = await authApi.register(user);
    expect([409, 422]).toContain(duplicateResponse.status());
  });

  test('API-TC-10 Get profile without token returns unauthorized @Regression', async ({ authApi }) => {
    const response = await authApi.getProfile('');
    expect(response.status()).toBe(401);
  });
});
