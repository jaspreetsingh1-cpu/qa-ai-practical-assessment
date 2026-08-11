# Requirements and Planning — Practice Software Testing Toolshop

**Application Under Test:** [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/)  
**API Documentation:** [https://api.practicesoftwaretesting.com/api/documentation](https://api.practicesoftwaretesting.com/api/documentation)  
**Assessment Start Date:** 10 August 2026  
**Submission Date:** 11 August 2026

---

## 1. Application Overview

The Toolshop is a small e-commerce web application backed by a REST API. Users can register, authenticate, manage a profile, browse a product catalog, manage a shopping cart, complete checkout with Cash on Delivery (COD), and view generated invoices. The UI is an Angular single-page application; the API follows standard REST patterns with bearer-token authentication.

### 1.1 Key User-Facing Capabilities

| Area | Capability |
|------|------------|
| Authentication | Registration, login, logout, profile view |
| Catalog | Browse products, view product details |
| Cart | Add items, update quantities, proceed to checkout |
| Checkout | Billing address, payment method (COD), invoice confirmation |
| Account | Profile management, invoice history |

### 1.2 API Capabilities

| Endpoint Group | Operations |
|----------------|------------|
| Users | Register, login, profile (GET/PATCH) |
| Products | List products with pagination |
| Carts | Create cart, add/update items, retrieve cart |
| Invoices | Create invoice (COD), list and retrieve invoices |

---

## 2. Acceptance Criteria (Derived from Assessment)

### AC1 — User Registration & Login

The user should be able to register with valid details, log in using the registered credentials, and verify their profile information successfully.

**UI scope:** Registration form, login form, account landing page, profile page.  
**API scope:** `POST /users/register`, `POST /users/login`, `GET /users/me`.

### AC2 — End-to-End Purchase Flow

The user should be able to browse products, add multiple items to the cart (including updating quantity), complete checkout using Cash on Delivery, and successfully view the generated invoice under My Invoices.

**UI scope:** Home/catalog, product detail, cart, multi-step checkout, invoice list.  
**API scope:** `GET /products`, cart lifecycle, `POST /invoices`, invoice retrieval.

**Critical UI behaviour:** Invoice generation requires pressing **Confirm** twice on the checkout payment step.

---

## 3. Requirements Traceability

| Req ID | Requirement | Manual | UI Auto | API Auto |
|--------|-------------|--------|---------|----------|
| REQ-01 | Register new user with valid data | MAN-TC-02 | UI-TC-02 | API-TC-01 |
| REQ-02 | Login with valid credentials | MAN-TC-01 | UI-TC-01 | API-TC-02 |
| REQ-03 | View and validate profile | MAN-TC-03 | UI-TC-03 | API-TC-03 |
| REQ-04 | Reject invalid login | MAN-TC-04 | UI-TC-08 | API-TC-08 |
| REQ-05 | Browse and open product detail | MAN-TC-05 | UI-TC-04 | API-TC-05 |
| REQ-06 | Add/update cart items | MAN-TC-06 | UI-TC-05 | API-TC-04, API-TC-06 |
| REQ-07 | Complete COD checkout | MAN-TC-07 | UI-TC-06 | API-TC-07 |
| REQ-08 | View invoice after purchase | MAN-TC-08 | UI-TC-07 | API-TC-07 |

---

## 4. Test Strategy

### 4.1 Test Levels

| Level | Purpose | Tool |
|-------|---------|------|
| Manual / Functional | Exploratory validation, UX checks, baseline scenarios | CSV test suite |
| UI Automation | Smoke and regression of critical user journeys | Playwright (Chromium) |
| API Automation | Contract and lifecycle validation without UI dependency | Playwright `request` context |

### 4.2 Smoke vs Regression

| Tag | Scope | When to Run |
|-----|-------|-------------|
| `@Smoke` | Happy-path checks for auth, catalog, and core API reads | After every change, pre-merge |
| `@Regression` | Full purchase flow, cart updates, invoice generation, negative auth | Nightly or pre-release |

### 4.3 Test Case Count

| Suite | Core cases | Extended regression | Total |
|-------|-------------|---------------------|-------|
| Manual | 8 (`MAN-TC-01`–`08`) | — | 8 |
| UI automation | 8 (`UI-TC-01`–`08`) | 1 (`UI-TC-09` guest sign-in) | 9 |
| API automation | 8 (`API-TC-01`–`08`) | 6 (lifecycle, duplicate email, invalid cart, etc.) | 14 |

- Manual: `FunctionalTestCase/toolshop-functional-tests.csv`
- UI automation: `PrismStructure/tests/ui/`
- API automation: `PrismStructure/tests/api/`
- **Total automated:** 23 tests

---

## 5. Scope

### 5.1 In Scope

- User registration and login (positive and negative)
- Profile validation for authenticated users
- Product catalog browsing and detail view
- Cart creation, add item, quantity update
- Checkout with Cash on Delivery and double-confirm invoice flow
- Invoice listing (UI) and invoice generation/retrieval (API)
- Test data generation with unique emails and dynamic passwords
- Execution reports (HTML + JSON)

### 5.2 Out of Scope

- Credit card / bank transfer payment methods
- Admin or back-office flows
- Performance, load, and security penetration testing
- Cross-browser matrix (Chromium only for automation)
- Mobile-specific layouts
- Password reset and email verification flows
- Product search filters and sorting edge cases

---

## 6. Test Data Strategy

| Data Type | Approach | Location |
|-----------|----------|----------|
| Dynamic users | `john.{timestamp}@doe.example` + `Pw!{timestamp}Aa9` password | `api/utils/testData.js`, `ui/utils/uiTestData.js` |
| Seed user | `customer2@practicesoftwaretesting.com` / `welcome01` (Jack Howe) | `api/config/env.js`, `ui/config/env.js` |
| Billing address | Static valid address with country `TG` | `ui/config/env.js` |
| API invoice payload | Swagger-aligned billing fields + `payment_method: cash-on-delivery` | `api/clients/invoiceApi.js` |

**Full test data strategy:** [`test-data-strategy.md`](test-data-strategy.md)

**AI-assisted data decisions:** AI identified that common passwords (`SuperSecure@123`) are rejected as leaked credentials (HTTP 422). Dynamic password generation was adopted to avoid registration failures.

---

## 7. Risks and Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Account lockout after repeated failed logins (HTTP 423) | UI/API auth tests fail | Medium | Use dedicated invalid-user email; switched seed user from `customer@` to `customer2@` |
| Leaked-password validation on registration | New user creation fails | High | Dynamic password via timestamp; avoid static common passwords |
| Flaky UI checkout (multi-step, postcode lookup) | Intermittent E2E failures | Medium | Explicit waits for profile load; double-confirm pattern; assert on stable "Payment was successful" message |
| `data-test` vs `data-testid` mismatch | Locators fail globally | High | Set `testIdAttribute: 'data-test'` in Playwright config |
| Shared test environment data pollution | Cart/invoice list assertions ambiguous | Low | Use `.first()` for invoice rows; unique users per API registration test |
| External SUT downtime or API changes | Full suite blocked | Low | Document environment URLs; validate against Swagger before automation |

---

## 8. Environment Assumptions

- **UI base URL:** `https://practicesoftwaretesting.com`
- **API base URL:** `https://api.practicesoftwaretesting.com`
- **Browser:** Chromium (headless)
- **Node.js:** 18+ with npm
- **Network:** Outbound HTTPS access to SUT required
- **No secrets in repo:** Credentials limited to public demo seed user

---

## 9. Execution Plan

1. Install dependencies: `cd PrismStructure && npm install && npx playwright install chromium`
2. Run smoke: `npm run test:smoke`
3. Run full regression: `npm run test` or `npm run test:regression`
4. Review HTML report: `PrismStructure/execution-reports/html-report/index.html`
5. Cross-check manual CSV scenarios against automation coverage matrix (Section 3)

**Latest execution status:** 23/23 automated tests passed (14 API + 9 UI) — 11 August 2026.

---

## 10. Framework Approach (Prism Pattern)

Automation follows the Prism structure:

- **API layer:** Client classes (`authApi`, `productApi`, `cartApi`, `invoiceApi`), fixtures, config, utilities
- **UI layer:** Page Object Model (`LoginPage`, `CartPage`, `CheckoutPage`, etc.), fixtures, config
- **Tests:** Thin spec files tagged `@Smoke` / `@Regression`, mapped to manual case IDs

This separation keeps tests readable, reusable, and aligned with how a production Playwright project would be organized.
