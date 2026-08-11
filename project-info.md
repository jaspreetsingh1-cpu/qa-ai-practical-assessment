# Project Info — QA AI Practical Assessment

**Primary AI Tool(s) Used:** Cursor (Auto / Composer for planning and docs; stronger models for automation and debugging)  
**Application Under Test:** Practice Software Testing Toolshop — Checkout & Application Flow  
**Assessment Start Date:** 10 August 2026  
**Submission Date:** 11 August 2026

---

## Project Summary

This project validates the Toolshop e-commerce application through manual functional tests and Playwright automation across UI and API tiers. The main focus is AC1 (user registration, login, and profile validation) and AC2 (browse → cart → COD checkout → invoice), with traceable mapping from requirements to **8 manual**, **9 UI**, and **14 API** automated test cases (23 total).

---

## Tools Used

| Category | Tool |
|----------|------|
| UI Automation | Playwright 1.51 (Chromium, headless) |
| API Automation | Playwright `request` context |
| Framework pattern | Prism (clients/pages/fixtures/config) |
| AI assistant | Cursor AI |
| Runtime | Node.js 24 LTS, npm |
| Reporting | Playwright HTML reporter, JSON results |
| Version control | Git (iterative commits) |

---

## UI Scope

### Positive Scenarios (@Smoke / @Regression)

| ID | Scenario | Tag |
|----|----------|-----|
| UI-TC-01 | Login with valid seed credentials | @Smoke |
| UI-TC-02 | Register new user and login | @Regression |
| UI-TC-03 | Validate profile fields after login | @Smoke |
| UI-TC-04 | Browse products and open product detail | @Smoke |
| UI-TC-05 | Add product to cart and update quantity | @Regression |
| UI-TC-06 | Complete COD checkout (double confirm) | @Smoke @Regression |
| UI-TC-07 | View invoice under My Invoices | @Regression |

### Negative Scenarios

| ID | Scenario | Tag |
|----|----------|-----|
| UI-TC-08 | Login with invalid credentials shows error | @Regression |
| UI-TC-09 | Guest user prompted to sign in from cart | @Regression |

### Edge Considerations (Manual / Exploratory)

- Checkout requires **two Confirm clicks** to generate invoice
- Postcode lookup auto-fills street/city when house number and postal code are entered
- Cart badge reflects total unit count across items

---

## API Scope

### Positive Scenarios (@Smoke / @Regression)

| ID | Scenario | Tag |
|----|----------|-----|
| API-TC-01 | Register new user | @Smoke |
| API-TC-02 | Login and obtain bearer token | @Smoke |
| API-TC-03 | Get authenticated profile | @Smoke |
| API-TC-04 | Create cart | @Smoke |
| API-TC-04b | Create cart and add product | @Regression |
| API-TC-05 | Fetch products list | @Smoke |
| API-TC-05b | Fetch single product by id | @Regression |
| API-TC-06 | Validate cart after quantity update | @Regression |
| API-TC-07 | Generate COD invoice and verify | @Regression |
| API-TC-12 | Full commerce lifecycle E2E | @Smoke |

### Negative Scenarios

| ID | Scenario | Tag |
|----|----------|-----|
| API-TC-08 | Login with invalid credentials (401/422/423) | @Regression |
| API-TC-09 | Register with duplicate email | @Regression |
| API-TC-10 | Get profile without token (401) | @Regression |
| API-TC-11 | Get cart with invalid id (404/422) | @Regression |

---

## Smoke vs Regression

| Suite | Command | Cases |
|-------|---------|-------|
| Smoke | `npm run test:smoke` | UI-TC-01, 03, 04, 06; API-TC-01–05, 12 |
| Regression | `npm run test:regression` | All 23 cases |
| Full | `npm run test` | All 23 cases |

---

## AI Workflow (Part A)

### 1. Project and SUT context

Context is provided to Cursor via the assessment brief, Google Doc participant guide, live UI exploration, and Swagger/OpenAPI documentation. Key facts (double-confirm checkout, `data-test` attributes, COD-only scope) are captured in `requirements-and-planning.md` before automation begins.

### 2. Requirement analysis

AI helped extract AC1/AC2 from the participant guide, map them to test objectives, and identify risks (account lockout, leaked passwords, multi-step checkout). Outputs were reviewed against the live application and API docs before test design.

### 3. Test planning and strategy

AI proposed a balanced UI + API split with 8 cases each, tagged for smoke and regression. Manual CSV cases mirror automation IDs for traceability. Prism folder structure was chosen to match assessment expectations.

### 4. Manual test case design

AI drafted functional, negative, and edge scenarios (invalid login, double confirm, cart quantity). Cases were refined after manual exploration of checkout and profile loading behaviour.

### 5. Automation design

Playwright with Prism pattern: API clients and UI page objects, shared fixtures (`loggedInUser`, `registeredUser`), environment config, and thin spec files. `testIdAttribute: 'data-test'` was set globally after discovering the app's attribute naming.

### 6. Validating AI-generated output

Every AI-generated script was run against the live SUT. Assertions were adjusted for actual API responses (`token_type: bearer`, invoice POST returns 201, cart update uses `result` field). Locators were verified in browser DevTools.

### 7. Test data generation

Unique emails via timestamp, dynamic passwords to bypass leaked-password checks, static billing address aligned with Swagger invoice payload. Seed user switched to `customer2@` after lockout on `customer@`.

### 8. Debugging with AI

AI helped diagnose HTTP 423 lockout, strict-mode locator violations on invoice list, profile fields loading asynchronously, and invalid-login tests conflicting with post-login URL waits.

### 9. Information not shared with AI

Production credentials, internal company data, API keys, and unrelated personal information are never included in prompts.

### 10. Reuse in a real project

This workflow scales to any web + API product: requirements doc → risk matrix → manual suite → Prism automation → tagged smoke/regression runs → prompt history for auditability. Cursor handles scaffolding; the engineer owns validation and scope decisions.

---

## Repository Structure

```
qa-ai-practical-assessment/
├── requirements-and-planning.md   # Requirements, strategy, risks
├── project-info.md                # This file
├── test-data-strategy.md          # Test data design and AI-assisted decisions
├── readme.md                      # Setup and execution guide
├── FunctionalTestCase/
│   └── toolshop-functional-tests.csv
├── ai-prompts/
│   ├── requirements-and-planning.md
│   ├── test-design.md
│   ├── test-data.md
│   ├── automation-and-debugging.md
│   └── documentation-and-summary.md
└── PrismStructure/                # Playwright API + UI automation
    ├── api/
    ├── ui/
    ├── tests/
    ├── execution-reports/
    ├── playwright.config.js
    └── package.json
```

---

## Execution Evidence

| Artifact | Path |
|----------|------|
| HTML report | `PrismStructure/execution-reports/html-report/index.html` |
| JSON results | `PrismStructure/execution-reports/test-results.json` |
| Screenshots / video | `PrismStructure/test-results/` (on failure only) |

**Latest status:** 23/23 automated tests passed (11 August 2026).

---

## Test Data Locations

| Data | File |
|------|------|
| API user payload builder | `PrismStructure/api/utils/testData.js` |
| Dynamic password helper | `PrismStructure/api/utils/password.js` |
| API seed user / env | `PrismStructure/api/config/env.js` |
| UI registration builder | `PrismStructure/ui/utils/uiTestData.js` |
| Full strategy | [`test-data-strategy.md`](test-data-strategy.md) |
| UI seed user / billing | `PrismStructure/ui/config/env.js` |
