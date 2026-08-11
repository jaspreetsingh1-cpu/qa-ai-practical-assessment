# AI Prompts – Requirements and Planning

Prompts used to understand the Toolshop flow, identify risks, and draft the test plan.

---

## Entry 1 — Initial requirement analysis

**Prompt:**
> Analyze the QA AI Practical Assessment requirements for Practice Software Testing Toolshop. Cover UI and API key flows, list all deliverables, and identify risks. Do not write code yet.

**AI Response (short summary):**
AI produced a structured requirements analysis covering AC1 (auth/profile) and AC2 (purchase flow), mapped deliverables (manual suite, Prism automation, reports, prompt history), and flagged risks such as multi-step checkout and shared demo accounts.

**Validation notes:**
Cross-checked against the Google Doc participant guide export. Confirmed double-confirm invoice requirement and 5–8 test case limit per suite.

---

## Entry 2 — Acceptance criteria extraction

**Prompt:**
> Extract AC1 and AC2 from the participant guide and convert them into test objectives for UI and API with smoke vs regression categorization.

**AI Response (short summary):**
AI split AC1 into registration, login, token, profile, and negative auth objectives. AC2 was broken into catalog, cart, checkout COD, and invoice verification for both UI and API tiers.

**Validation notes:**
Objectives were added to `requirements-and-planning.md` traceability matrix and aligned with final test case IDs (UI-TC-01–08, API-TC-01–08).

---

## Entry 3 — Risk identification

**Prompt:**
> What are the main testing risks for an external demo e-commerce app with Playwright UI and API automation?

**AI Response (short summary):**
AI identified account lockout, flaky checkout steps, leaked-password validation, locator attribute mismatches, and environment instability.

**Validation notes:**
All five risks materialized during implementation. Lockout and leaked-password issues were mitigated with seed user switch and dynamic passwords.

---

## Entry 4 — Scope boundaries

**Prompt:**
> Define in-scope and out-of-scope items for the Toolshop assessment within the 5–10 hour effort guideline.

**AI Response (short summary):**
AI recommended focusing on COD checkout, auth flows, and core cart/invoice API lifecycle while excluding payment cards, admin, and performance testing.

**Validation notes:**
Scope section in `requirements-and-planning.md` reflects these boundaries. Stretch scenarios were deliberately excluded to keep artifacts strong.

---

## Entry 5 — Test strategy document structure

**Prompt:**
> Draft an outline for requirements-and-planning.md including traceability, test data strategy, and execution plan for the assessment submission.

**AI Response (short summary):**
AI proposed sections for overview, AC mapping, strategy, scope, risks, environment, and framework approach matching the required repository structure.

**Validation notes:**
Outline was used as the template for the final `requirements-and-planning.md` at repository root.
