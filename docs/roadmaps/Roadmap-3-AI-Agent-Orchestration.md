# Roadmap 3: AI Agent Orchestration

## Project analysis

- Roadmap 1 defines the Playwright BDD framework conventions. The project uses DemoBlaze while the reference examples use SauceDemo; keep the conventions and use DemoBlaze behavior and test data.
- The framework currently has two homepage BDD scenarios, a `HomePage` page object, a scenario-scoped `homePage` fixture, and a Chromium HTML report.
- Roadmap 2 defines seven reusable skills and their input/output flow. Those skills are a prerequisite for this roadmap; create and validate them before end-to-end orchestration.
- This roadmap follows `docs/reference/Roadmap-3-Reference.md`. It plans `AGENTS.md` and workflow documents but does not create them until implementation is instructed.

## Phase 1 — Agent Setup

### Step 1: Confirm prerequisites

Before orchestration work starts, confirm:

- Roadmap 1 framework setup and fixture migration are complete.
- All seven Roadmap 2 skills exist under `.agents/skills/` and have passed individual validation.
- Roadmap 1, Roadmap 2, and Roadmap 3 reference documents are available.

### Step 2: Write framework guidelines

**File:** `docs/framework-guidelines.md`

Document how automation changes must fit the existing project:

- Project structure and key files
- TypeScript, Playwright Test, `playwright-bdd`, page-object, and fixture conventions
- Locator, action, and assertion standards from Roadmap 1
- Reuse of existing features, step definitions, page objects, fixtures, and utilities
- Environment and test-data handling; never expose `.env` values
- BDD generation, type-check, Chromium execution, and report commands

Keep this file focused on implementation standards.

### Step 3: Write the requirement-to-execution workflow

**File:** `docs/requirement-to-execution-workflow.md`

Define the work sequence and handoffs:

1. Requirement Analysis
2. Test Scenario Design
3. BDD Feature Generation
4. Framework Impact Analysis
5. Scope review and user approval where needed
6. Automation Implementation
7. Code Review
8. Execution and Debugging
9. Final execution summary

Specify each skill's input and output, when to ask for clarification, which changes need user approval, how to handle failures, a limited retry rule, and when to stop.

Keep this file focused on workflow and decisions; link to framework guidelines for coding rules.

### Step 4: Write the central agent instructions

**File:** `AGENTS.md`

Tell the project agent to:

- Read and follow `docs/framework-guidelines.md` and `docs/requirement-to-execution-workflow.md`.
- Select the relevant Roadmap 2 skills and pass each output to the next step.
- Preserve existing behavior and reuse framework components.
- Clarify critical requirement gaps and obtain approval at defined scope gates.
- Stop on unresolved blockers or retry limits and report the result accurately.

Keep `AGENTS.md` short and use it to point to the detailed documents and skills.

### Phase 1 validation

- Confirm both documentation files and `AGENTS.md` exist at the planned paths.
- Verify all referenced skill paths and commands match the current repository.
- Check that agent instructions, framework conventions, and workflow rules do not conflict or duplicate detailed guidance.

## Phase 2 — End-to-End Agent Validation

### Step 5: Submit a small business requirement

Use a new, read-only DemoBlaze requirement that extends the homepage flow, such as verifying that a user can open a product and view its name and price. The test must not require creating an account or using a secret.

Ask the agent to follow `AGENTS.md` and produce the full requirement-to-execution result.

### Step 6: Validate the complete workflow

Check that the agent:

- Selects the skills in the defined order and passes outputs forward.
- Identifies current framework components before proposing files or edits.
- Reuses the `HomePage` fixture and registered steps where applicable.
- Follows the Roadmap 1 page-object and assertion conventions.
- Observes scope approval, validation, failure, and retry rules.
- Runs code review before generating and executing BDD tests.
- Reports application defects separately from automation failures.

### Step 7: Review final results

The final response should report requirement coverage, scenarios, reused components, changed files, code review findings, test results, fixes, and any unresolved issues.

### Phase 2 validation

- Confirm the end-to-end scenario and generated BDD tests match the approved requirement and exercise reuse of the existing homepage fixture where appropriate.
- Confirm `npx tsc --noEmit`, `npx bddgen`, and the relevant Playwright run complete or report a clear blocker.
- Inspect the configured HTML report at `reports/html-report`.
- Verify valid assertions were not weakened to force a pass and secrets were not printed or committed.

## Completion criteria

- Framework guidelines, workflow documentation, and `AGENTS.md` agree and reference the existing seven skills.
- A new requirement has successfully passed through analysis, scenario design, impact analysis, implementation, review, execution, and final reporting.
- The agent reuses the framework and stops safely when required information or approval is missing.

## Implementation status

Planning only. Roadmap 2 skill validation is a prerequisite; no orchestration files have been created.
