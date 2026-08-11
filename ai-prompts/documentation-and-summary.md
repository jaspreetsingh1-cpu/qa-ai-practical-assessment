# AI Prompts – Documentation and Summary

Prompts used for writing README, reports, and submission artifacts.

---

## Entry 1 — Root README structure

**Prompt:**
> Write a comprehensive readme.md for the qa-ai-practical-assessment repo with setup, run commands, project structure, and deliverables index per the participant guide.

**AI Response Summary:**
AI drafted sections for prerequisites, install, smoke/regression commands, report locations, folder structure, and links to all submission artifacts.

**Validation notes:**
Expanded root readme from API-only stub to full submission guide. PrismStructure README updated for UI + API.

---

## Entry 2 — requirements-and-planning.md

**Prompt:**
> Create requirements-and-planning.md with application overview, AC mapping, test strategy, scope, risks, and execution plan for Toolshop assessment.

**AI Response Summary:**
AI produced a full planning document with traceability matrix, smoke/regression strategy, test data approach, and risk mitigations.

**Validation notes:**
Reviewed against live test suite. Latest execution status (16/16 passed) added as evidence.

---

## Entry 3 — project-info.md (Part A)

**Prompt:**
> Create project-info.md covering all 10 Part A AI workflow questions from the participant guide plus UI/API scope tables.

**AI Response Summary:**
AI structured the document with project summary, tools, positive/negative scenario tables, smoke/regression commands, and AI workflow reflection.

**Validation notes:**
Matches submission template fields (dates, tools, setup summary). Cross-referenced with actual repo paths.

---

## Entry 4 — Execution report summary

**Prompt:**
> Summarize Playwright test execution results for submission: 8 API + 8 UI all passing. Where are reports stored?

**AI Response Summary:**
AI listed report paths: HTML at `execution-reports/html-report/index.html`, JSON at `execution-reports/test-results.json`, failure artifacts in `test-results/`.

**Validation notes:**
Paths verified after full suite run. `npm run report` opens HTML report locally.

---

## Entry 5 — Submission checklist

**Prompt:**
> List remaining assessment deliverables and repository structure per Google Doc participant guide.

**AI Response Summary:**
AI confirmed required folders: FunctionalTestCase, PrismStructure, ai-prompts (5 files), project-info.md, readme.md, execution reports with all tests passed.

**Validation notes:**
Used as final checklist before submission. Git iterative commits noted as pending if Git is not installed locally.
