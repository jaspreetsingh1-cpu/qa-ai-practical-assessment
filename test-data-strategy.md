# Test Data Strategy — Practice Software Testing Toolshop

**Application:** [practicesoftwaretesting.com](https://practicesoftwaretesting.com/)  
**API:** [api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com/api/documentation)  
**Last updated:** 11 August 2026

---

## 1. Objectives

- Provide **repeatable, isolated** test data for UI and API automation
- Avoid collisions on the shared demo environment (unique users per run)
- Align payloads with **Swagger/OpenAPI** contracts
- Document **AI-assisted** decisions that improved data reliability

---

## 2. Data Categories

| Category | Usage | Lifecycle |
|----------|-------|-----------|
| Seed user | UI login, profile, checkout smoke paths | Static — pre-seeded on SUT |
| Dynamic users | Registration, API auth, invoice tests | Created per test run |
| Products | Cart and checkout | Fetched at runtime from `GET /products` |
| Cart IDs | API cart lifecycle | Created via `POST /carts` per test |
| Billing address | UI checkout + API invoice | Static valid address (country `TG`) |
| Negative credentials | Invalid login tests | Fixed fictional email (never seed user) |

---

## 3. Seed User (Static)

Used for stable UI flows where registration overhead is unnecessary.

| Field | Value |
|-------|-------|
| Email | `customer2@practicesoftwaretesting.com` |
| Password | `welcome01` |
| Display name | Jack Howe |
| First / Last | Jack / Howe |

**Location:** `PrismStructure/ui/config/env.js`, `PrismStructure/api/config/env.js`

**AI-assisted decision:** Switched from `customer@practicesoftwaretesting.com` after HTTP 423 account lockout from repeated invalid-login runs during test development.

---

## 4. Dynamic User Registration

### 4.1 Email generation

```
john.{timestamp}@doe.example
```

Implemented in `PrismStructure/api/utils/testData.js` (`uniqueEmail()`) and reused by `PrismStructure/ui/utils/uiTestData.js`.

### 4.2 Password generation

```
Pw!{timestamp}Aa9
```

Implemented in `PrismStructure/api/utils/password.js` (`buildPassword()`).

**AI-assisted decision:** Static password `SuperSecure@123` triggered HTTP 422 *leaked password* rejection. Dynamic passwords satisfy complexity rules and avoid breach-list checks.

### 4.3 Registration payload (API)

| Field | Example | Source |
|-------|---------|--------|
| first_name | John | `buildUserPayload()` |
| last_name | Doe | `buildUserPayload()` |
| email | john.1723382400000@doe.example | `uniqueEmail()` |
| password | Pw!1723382400000Aa9 | `buildPassword()` |
| dob | 1970-01-01 | Static (18–75 years rule) |
| phone | 0987654321 | Static |
| address.street | Street 1 | Static |
| address.country | TG | Static (Swagger-aligned) |
| address.postal_code | 1234AA | Static |

### 4.4 Registration form (UI)

Mirrors API fields via `buildRegistrationData()` in `ui/utils/uiTestData.js` with camelCase keys mapped to form `data-test` fields.

---

## 5. Product Data

| Approach | Detail |
|----------|--------|
| Runtime fetch | `GET /products?page=1` — first in-stock product used |
| Named product (UI) | `Claw Hammer` for checkout scenarios (search + open) |
| Single product (API) | `GET /products/{id}` after list fetch |

**Rationale:** Avoids hardcoded product IDs that may change between SUT versions.

---

## 6. Cart Data

| Step | API | Data |
|------|-----|------|
| Create cart | `POST /carts` | Returns `id` (ULID) |
| Add item | `POST /carts/{id}` | `{ product_id, quantity }` |
| Validate | `GET /carts/{id}` | Assert items and totals |
| Update qty | `PUT /carts/{id}/product/quantity` | `{ product_id, quantity: 3 }` |

Cart IDs are **never reused** across tests to prevent cross-test pollution.

---

## 7. Billing & Invoice Data

### UI checkout (`ui/config/env.js`)

```javascript
{
  street: 'Test street 98',
  city: 'Vienna',
  state: 'Illinois',
  country: 'TG',
  postalCode: '44000',
  houseNumber: '98',
}
```

### API invoice (`api/clients/invoiceApi.js`)

```javascript
{
  billing_street: 'Zoey Shore',
  billing_city: 'Hesselbury',
  billing_state: 'Florida',
  billing_country: 'TG',
  billing_postal_code: '1234AA',
  payment_method: 'cash-on-delivery',
  payment_details: {},
  cart_id: '<from POST /carts>',
}
```

**Payment method:** Cash on Delivery only (assessment scope).

---

## 8. Negative Test Data

| Test | Email | Password | Purpose |
|------|-------|----------|---------|
| UI-TC-08 / API-TC-08 | `invalid.user@doe.example` | `WrongPassword@99` | Invalid login — never use seed user |
| API-TC-09 | Same email twice | Dynamic | Duplicate registration |
| API-TC-10 | N/A (no token) | N/A | Unauthorized profile access |
| API-TC-11 | N/A | N/A | Invalid cart ID `invalid-cart-id-00000` |

---

## 9. Fixtures

| Fixture | File | Behaviour |
|---------|------|-----------|
| `registeredUser` | `api/fixtures/apiFixtures.js` | Registers + logs in via API; provides bearer token |
| `loggedInUser` | `ui/fixtures/uiFixtures.js` | Logs in seed user before UI test |

---

## 10. Environment Configuration

| Variable | Default | Purpose |
|----------|---------|---------|
| `UI_BASE_URL` | `https://practicesoftwaretesting.com` | UI test target |
| `API_BASE_URL` | `https://api.practicesoftwaretesting.com` | API test target |

No secrets or API keys are stored in the repository.

---

## 11. AI-Assisted Data Creation Log

| Issue | AI recommendation | Outcome |
|-------|-------------------|---------|
| Registration 422 leaked password | Use timestamp-based unique passwords | `password.js` helper |
| Account lockout 423 | Separate seed user + dedicated invalid email | `customer2@` seed |
| Duplicate email failures | Timestamp in email local part | `uniqueEmail()` |
| Invoice payload 422 | Align billing fields with Swagger `InvoiceRequest` | `invoiceApi.js` client |
| Profile assertion timing | Wait for async profile load before assert | `AccountPage.openProfile()` |

Full prompt history: [`ai-prompts/test-data.md`](ai-prompts/test-data.md)

---

## 12. Data Cleanup

The shared demo environment does **not** require explicit teardown. Tests use unique users and carts per run. Historical invoices on the seed account are handled by asserting `.first()` row contains `INV-` prefix.
