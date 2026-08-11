# PrismStructure — Playwright UI + API Automation

Playwright automation suite for [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) using the Prism framework pattern.

## Prerequisites

- Node.js 18+ and npm
- Chromium (installed via Playwright)

## Setup

```bash
cd PrismStructure
npm install
npx playwright install chromium
```

## Run Tests

```bash
# All tests (API + UI)
npm run test

# API only (14 tests)
npm run test:api

# UI only (9 tests)
npm run test:ui

# By tag
npm run test:smoke
npm run test:regression
```

## Reports

```bash
npm run report
```

- **HTML:** `execution-reports/html-report/index.html`
- **JSON:** `execution-reports/test-results.json`

## Test Cases

### API

| ID | Description | Tag |
|----|-------------|-----|
| API-TC-01 | Register new user | @Smoke |
| API-TC-02 | Login and obtain token | @Smoke |
| API-TC-03 | Get user profile | @Smoke |
| API-TC-04 | Create cart | @Smoke |
| API-TC-04b | Create cart and add product | @Regression |
| API-TC-05 | Fetch products list | @Smoke |
| API-TC-05b | Fetch single product by id | @Regression |
| API-TC-06 | Validate cart after update | @Regression |
| API-TC-07 | Generate COD invoice | @Regression |
| API-TC-08 | Invalid login | @Regression |
| API-TC-09 | Duplicate email registration | @Regression |
| API-TC-10 | Profile without token | @Regression |
| API-TC-11 | Invalid cart id | @Regression |
| API-TC-12 | Full commerce lifecycle E2E | @Smoke |

### UI

| ID | Description | Tag |
|----|-------------|-----|
| UI-TC-01 | Login with valid credentials | @Smoke |
| UI-TC-02 | User registration | @Regression |
| UI-TC-03 | Profile validation | @Smoke |
| UI-TC-04 | Browse products | @Smoke |
| UI-TC-05 | Cart add and quantity update | @Regression |
| UI-TC-06 | COD checkout | @Smoke @Regression |
| UI-TC-07 | View invoices | @Regression |
| UI-TC-08 | Invalid login | @Regression |
| UI-TC-09 | Guest sign-in from cart | @Regression |

## Structure

```
PrismStructure/
├── api/
│   ├── clients/     # Auth, Product, Cart, Invoice API clients
│   ├── config/      # Environment constants
│   ├── fixtures/    # Playwright test fixtures
│   └── utils/       # Test data and password helpers
├── ui/
│   ├── pages/       # Page Object Model classes
│   ├── config/      # UI environment constants
│   ├── fixtures/    # UI test fixtures (loggedInUser)
│   └── utils/       # Registration data builder
├── tests/
│   ├── api/         # API spec files
│   └── ui/          # UI spec files
├── execution-reports/
├── playwright.config.js
└── package.json
```

## Configuration

- `testIdAttribute: 'data-test'` (required for UI locators)
- API project base URL: `https://api.practicesoftwaretesting.com`
- UI project base URL: `https://practicesoftwaretesting.com`
