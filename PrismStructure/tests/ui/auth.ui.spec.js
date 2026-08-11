const { expect } = require('@playwright/test');
const { test } = require('../../ui/fixtures/uiFixtures');
const { buildRegistrationData } = require('../../ui/utils/uiTestData');
const { SEED_USER } = require('../../ui/config/env');

test.describe('UI Authentication', () => {
  test('UI-TC-01 User login with valid credentials @Smoke @Regression', async ({
    loginPage,
    accountPage,
  }) => {
    await loginPage.open();
    await loginPage.login(SEED_USER.email, SEED_USER.password);
    await accountPage.expectLoaded();
    await accountPage.expectSignedInAs(SEED_USER.displayName);
  });

  test('UI-TC-02 User registration with valid details @Regression', async ({
    registerPage,
    loginPage,
    accountPage,
  }) => {
    const user = buildRegistrationData();

    await registerPage.open();
    await registerPage.register(user);
    await expect(registerPage.page).toHaveURL(/\/auth\/login/);

    await loginPage.login(user.email, user.password);
    await accountPage.expectLoaded();
    await accountPage.expectSignedInAs(`${user.firstName} ${user.lastName}`);
  });

  test('UI-TC-03 Validate user profile after login @Smoke @Regression', async ({
    loginPage,
    accountPage,
    loggedInUser,
  }) => {
    await accountPage.openProfile();
    await expect(accountPage.page.getByTestId('email')).toHaveValue(loggedInUser.email);
    await expect(accountPage.page.getByTestId('first-name')).toHaveValue(loggedInUser.firstName);
    await expect(accountPage.page.getByTestId('last-name')).toHaveValue(loggedInUser.lastName);
  });

  test('UI-TC-08 Login with invalid credentials @Regression', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid.user@doe.example', 'WrongPassword@99', {
      waitForAccount: false,
    });
    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.page).toHaveURL(/\/auth\/login/);
  });
});
