# QA AI Practical Assessment

AI-assisted QA delivery for the [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) — manual functional tests, Playwright UI automation, and Playwright API automation using the Prism framework pattern.

**System Under Test**

| Tier | URL |
|------|-----|
| UI | https://practicesoftwaretesting.com |
| API | https://api.practicesoftwaretesting.com/api/documentation |

---

## Deliverables Index

| # | Deliverable | Location |
|---|-------------|----------|
| 1 | Requirements and risk analysis | [`requirements-and-planning.md`](requirements-and-planning.md) |
| 2 | Project info (scope, AI workflow) | [`project-info.md`](project-info.md) |
| 3 | Manual test suite | [`FunctionalTestCase/toolshop-functional-tests.csv`](FunctionalTestCase/toolshop-functional-tests.csv) |
| 4 | UI automation (8 cases) | [`PrismStructure/tests/ui/`](PrismStructure/tests/ui/) |
| 5 | API automation (8 cases) | [`PrismStructure/tests/api/`](PrismStructure/tests/api/) |
| 6 | Test data strategy | [`requirements-and-planning.md` §6](requirements-and-planning.md), [`project-info.md`](project-info.md) |
| 7 | Execution evidence | [`PrismStructure/execution-reports/html-report/index.html`](PrismStructure/execution-reports/html-report/index.html) |
| 8 | This README | `readme.md` |
| 9 | AI prompt history | [`ai-prompts/`](ai-prompts/) |

---

## Prerequisites

- **Node.js** 18+ and **npm** 9+
- **Git** (for version control and submission)
- Outbound HTTPS access to the Toolshop UI and API

---

## Quick Start

```bash
cd PrismStructure
npm install
npx playwright install chromium
```

### Run all tests (API + UI)

```bash
npm run test
```

### Run by suite

```bash
npm run test:api       # 8 API tests
npm run test:ui        # 8 UI tests
```

### Run by tag

```bash
npm run test:smoke       # @Smoke tests only
npm run test:regression  # @Regression tests only
```

### View HTML report

```bash
npm run report
```

Or open directly:

`PrismStructure/execution-reports/html-report/index.html`

---

## Test Coverage Summary

| Suite | Cases | Status |
|-------|-------|--------|
| Manual (CSV) | 8 | Designed |
| UI automation | 8 | 8/8 passed |
| API automation | 8 | 8/8 passed |

### UI test cases

| ID | Description | Tag |
|----|-------------|-----|
| UI-TC-01 | Login with valid credentials | @Smoke |
| UI-TC-02 | User registration | @Regression |
| UI-TC-03 | Profile validation | @Smoke |
| UI-TC-04 | Browse products | @Smoke |
| UI-TC-05 | Cart add and quantity update | @Regression |
| UI-TC-06 | COD checkout | @Regression |
| UI-TC-07 | View invoices | @Regression |
| UI-TC-08 | Invalid login | @Regression |

### API test cases

| ID | Description | Tag |
|----|-------------|-----|
| API-TC-01 | Register user | @Smoke |
| API-TC-02 | Login / token | @Smoke |
| API-TC-03 | Get profile | @Smoke |
| API-TC-04 | Create cart, add item | @Regression |
| API-TC-05 | Fetch products | @Smoke |
| API-TC-06 | Validate cart update | @Regression |
| API-TC-07 | Generate COD invoice | @Regression |
| API-TC-08 | Invalid login | @Regression |

---

## Project Structure

```
qa-ai-practical-assessment/
├── requirements-and-planning.md
├── project-info.md
├── readme.md
├── FunctionalTestCase/
│   └── toolshop-functional-tests.csv
├── ai-prompts/
│   ├── requirements-and-planning.md
│   ├── test-design.md
│   ├── test-data.md
│   ├── automation-and-debugging.md
│   └── documentation-and-summary.md
└── PrismStructure/
    ├── api/                  # API clients, fixtures, config, utils
    ├── ui/                   # Page objects, fixtures, config, utils
    ├── tests/
    │   ├── api/              # API spec files
    │   └── ui/               # UI spec files
    ├── execution-reports/    # HTML + JSON reports
    ├── playwright.config.js
    └── package.json
```

---

## Test Data

| Purpose | Location |
|---------|----------|
| API payloads | `PrismStructure/api/utils/testData.js` |
| Dynamic passwords | `PrismStructure/api/utils/password.js` |
| Seed user (UI/API) | `PrismStructure/ui/config/env.js` |
| Billing address | `PrismStructure/ui/config/env.js` |

**Seed user:** `customer2@practicesoftwaretesting.com` / `welcome01` (Jack Howe)

New users are created dynamically with unique emails (`john.{timestamp}@doe.example`) and non-leaked passwords.

---

## Environment Variables (Optional)

| Variable | Default |
|----------|---------|
| `UI_BASE_URL` | `https://practicesoftwaretesting.com` |
| `API_BASE_URL` | `https://api.practicesoftwaretesting.com` |

---

## Reports and Evidence

| Artifact | Path |
|----------|------|
| HTML report | `PrismStructure/execution-reports/html-report/index.html` |
| JSON results | `PrismStructure/execution-reports/test-results.json` |
| Failure screenshots/video | `PrismStructure/test-results/` |

---

## Framework

- **Playwright** with **Prism pattern** (clients + page objects + fixtures)
- UI locators use `data-test` attribute (`testIdAttribute` in config)
- Checkout requires **double Confirm** click for invoice generation

See [`PrismStructure/README.md`](PrismStructure/README.md) for framework-specific details.

---

## Manual Testing

Open `FunctionalTestCase/toolshop-functional-tests.csv` in Excel or any CSV viewer. Each manual case maps to corresponding UI and API automation IDs for traceability.

---

## AI Prompt History

All prompts used during requirements analysis, test design, test data, automation, debugging, and documentation are recorded in [`ai-prompts/`](ai-prompts/).

---

## Submission Notes

- Push to a **public Git repository** with **iterative commits** (not a single commit)
- Ensure all automated tests pass before submission
- Share the repository URL with evaluators
