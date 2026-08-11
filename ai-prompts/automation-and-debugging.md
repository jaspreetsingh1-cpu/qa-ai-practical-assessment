# AI Prompts – Automation and Debugging

Prompts used for automation structure, assertions, and analyzing failures/logs.

---

## Entry 1 — Prism framework scaffolding

**Prompt:**
> Create Playwright Prism structure for Toolshop with separate api/ and ui/ folders, clients, page objects, fixtures, and playwright.config.js with two projects.

**AI Response Summary:**
AI scaffolded `PrismStructure/` with api clients (auth, product, cart, invoice), UI pages, fixtures, and dual-project config with `data-test` attribute.

**Validation notes:**
Structure matches assessment guide. All 16 tests pass after iterative fixes.

---

## Entry 2 — data-test vs data-testid

**Prompt:**
> Playwright getByTestId cannot find elements on practicesoftwaretesting.com. What is wrong?

**AI Response Summary:**
AI identified the app uses `data-test` not `data-testid` and recommended `testIdAttribute: 'data-test'` in playwright.config.js.

**Validation notes:**
One-line config fix resolved all UI locator failures.

---

## Entry 3 — Checkout double confirm

**Prompt:**
> UI checkout test fails — invoice not generated. Assessment says press confirm twice. How to automate?

**AI Response Summary:**
AI added `confirmInvoiceTwice()` in CheckoutPage clicking Confirm twice and asserting "Payment was successful".

**Validation notes:**
UI-TC-06 and UI-TC-07 pass. Invoice confirmation page text was unreliable; payment success message used instead.

---

## Entry 4 — Account lockout debugging

**Prompt:**
> Multiple UI tests fail at login with 423 or timeout. API TC-08 also fails. Diagnose root cause.

**AI Response Summary:**
AI traced failures to account lockout from repeated invalid login attempts on the seed user. Recommended new seed user and dedicated invalid email for negative tests.

**Validation notes:**
Switch to customer2@ restored 14/16, then remaining locator/wait fixes achieved 16/16.

---

## Entry 8 — Extended API and UI test cases

**Prompt:**
> Generate API automation test cases and UI automation test cases for the assessment flows.

**AI Response Summary:**
AI created Playwright API suite (14 tests) with lifecycle E2E, negative auth/cart cases, and UI suite (9 tests) with page objects, guest checkout access test, and invoice polling.

**Validation notes:**
23/23 tests pass. Core 8 manual cases map to UI-TC-01–08 and API-TC-01–08 for traceability.

---

## Entry 5 — Strict mode invoice locator

**Prompt:**
> UI-TC-07 fails: getByText(/INV-/) resolved to 15 elements strict mode violation. Fix InvoicesPage assertion.

**AI Response Summary:**
AI suggested using `table tbody tr` locator and asserting `.first()` row contains INV- prefix.

**Validation notes:**
`InvoicesPage.expectAtLeastOneInvoice()` updated. Test passes with multiple historical invoices on seed account.

---

## Entry 6 — Profile page async load

**Prompt:**
> UI-TC-03 email field is empty when asserted immediately after openProfile. How to fix?

**AI Response Summary:**
AI recommended waiting for email input to have non-empty value before assertions in `AccountPage.openProfile()`.

**Validation notes:**
Added `expect(email).not.toHaveValue('')` wait. UI-TC-03 passes consistently.

---

## Entry 7 — Invalid login URL wait conflict

**Prompt:**
> UI-TC-08 fails because login() waits for /account URL but invalid login stays on login page.

**AI Response Summary:**
AI added optional `waitForAccount: false` parameter to `LoginPage.login()` for negative test scenarios.

**Validation notes:**
UI-TC-08 passes. Positive tests still wait for account redirect by default.
