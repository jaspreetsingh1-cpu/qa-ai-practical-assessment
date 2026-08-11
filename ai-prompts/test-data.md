# AI Prompts – Test Data

Prompts used to generate test data for UI + API.

---

## Entry 1 — Unique user registration data

**Prompt:**
> Generate a test data strategy for Toolshop API registration. Fields must match Swagger. Avoid duplicate email failures.

**AI Response Summary:**
AI proposed timestamp-based emails (`john.{timestamp}@doe.example`), static address with country `TG`, and a helper function `buildUserPayload()`.

**Validation notes:**
Implemented in `api/utils/testData.js`. Registration returns 201 consistently.

---

## Entry 2 — Leaked password issue

**Prompt:**
> API registration returns 422 with message about leaked password for SuperSecure@123. How do we fix test data?

**AI Response Summary:**
AI explained the API rejects commonly breached passwords and suggested dynamic passwords with complexity (`Pw!{timestamp}Aa9`).

**Validation notes:**
`api/utils/password.js` implements `buildPassword()`. Shared by UI registration via `ui/utils/uiTestData.js`.

---

## Entry 3 — Seed user selection

**Prompt:**
> customer@practicesoftwaretesting.com returns 423 locked. What seed user should UI tests use?

**AI Response Summary:**
AI recommended switching to `customer2@practicesoftwaretesting.com` with password `welcome01` and display name Jack Howe per demo account documentation.

**Validation notes:**
Updated in `api/config/env.js` and `ui/config/env.js`. Profile assertions use Jack/Howe.

---

## Entry 4 — Billing address for checkout

**Prompt:**
> What billing address fields are required for Toolshop UI checkout and API invoice POST?

**AI Response Summary:**
AI aligned fields with Swagger invoice body: street, city, state, country (`TG`), postal code, house number, and `payment_method: cash-on-delivery`.

**Validation notes:**
`BILLING_ADDRESS` in `ui/config/env.js`. Invoice API client uses matching snake_case payload.

---

## Entry 5 — API fixture for authenticated tests

**Prompt:**
> Design a Playwright fixture that registers a user and provides a bearer token for API tests.

**AI Response Summary:**
AI proposed `registeredUser` fixture: register via authApi, login, return user object with token for downstream cart/invoice tests.

**Validation notes:**
Implemented in `api/fixtures/apiFixtures.js`. Used by API-TC-03, API-TC-07, and cart tests needing auth context.
