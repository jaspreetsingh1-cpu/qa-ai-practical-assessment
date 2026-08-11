# AI Prompts – Test Design

Prompts used to generate or refine test scenarios and test cases for UI + API.

---

## Entry 1 — API test case suite

**Prompt:**
> Design 8 API test cases for Practice Software Testing Toolshop covering AC1 and AC2. Include IDs, tags (@Smoke/@Regression), and map to Prism client structure.

**AI Response Summary:**
AI proposed API-TC-01 through API-TC-08: register, login, profile, cart add, products list, cart validate, invoice COD, invalid login.

**Validation notes:**
Cases fit the 5–8 limit. Invalid login accepts 401/422/423 after observing lockout behaviour. Invoice test validates GET response for line items.

---

## Entry 2 — UI test case suite

**Prompt:**
> Design 8 UI Playwright test cases for Toolshop: auth, catalog, cart, checkout COD, invoice view, and invalid login. Use Page Object Model.

**AI Response Summary:**
AI proposed UI-TC-01 through UI-TC-08 with page objects for Login, Register, Account, Home, Product, Cart, Checkout, and Invoices.

**Validation notes:**
Manual CSV rows mirror these IDs. Checkout cases include double-confirm step per application behaviour.

---

## Entry 3 — Manual test CSV format

**Prompt:**
> Create manual functional test case CSV columns and 8 rows traceable to UI and API automation for Toolshop key flows.

**AI Response Summary:**
AI suggested columns: Test Case ID, Title, Module, Priority, Type, Pre-conditions, Test Steps, Expected Result, Tags, Automation Mapping.

**Validation notes:**
Saved as `FunctionalTestCase/toolshop-functional-tests.csv`. Steps verified against live checkout flow.

---

## Entry 4 — Smoke vs regression tagging

**Prompt:**
> Which Toolshop test cases should be @Smoke vs @Regression given AC1 and AC2?

**AI Response Summary:**
Smoke: login, profile, catalog browse, API register/login/profile/products. Regression: registration UI, cart update, full checkout, invoice view, invalid login, cart/invoice API flows.

**Validation notes:**
Tags applied in spec file titles. `npm run test:smoke` runs 7 cases; full suite runs 16.

---

## Entry 5 — Negative test design

**Prompt:**
> How should invalid login tests be designed to avoid locking out the seed user?

**AI Response Summary:**
AI recommended using a dedicated fictional email (`invalid.user@doe.example`) for negative tests and a separate seed account for positive flows.

**Validation notes:**
Implemented in UI-TC-08 and API-TC-08. Seed user changed to `customer2@` after `customer@` was locked out from earlier runs.
