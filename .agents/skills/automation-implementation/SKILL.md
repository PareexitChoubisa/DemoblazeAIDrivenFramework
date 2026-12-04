---
name: automation-implementation
description: Implement an approved Playwright BDD change from validated Gherkin and a framework impact plan, reusing existing project components.
---

# Automation Implementation

## Purpose
Implement only the validated and approved automation scope in the existing framework.

## Input
Approved Gherkin and a validated framework impact plan, including required scope approval.

## Instructions
1. Recheck the plan against the current repository before editing.
2. Reuse existing features, steps, page objects, fixtures, utilities, and test data where they fit.
3. Make the smallest necessary changes under features, src/pages, src/step-definitions, src/config, src/utils, or test-data.
4. Follow the root Playwright configuration and playwright-bdd setup; do not add another Cucumber runner.
5. Follow Roadmap 1 conventions: private snake_case locator fields, one browser action per method, one value per input method, locator getters, and no assertions inside page objects.
6. Reuse the homePage fixture and keep user-facing assertions in step definitions.
7. Report changed files and plan deviations; hand the implementation to Code Review.

## Rules
- Do not exceed approved scope or invent requirements.
- Do not duplicate steps or existing page-object behavior.
- Do not weaken expected behavior for implementation convenience.
- Do not run browser tests; Execution and Debugging owns that step.
- Stop if the plan is invalidated or a critical decision is missing.

## Output
Implemented behavior, changed files, reused components, deviations, and remaining questions.

## Validation criteria
- Changes match approved Gherkin and the impact plan.
- Existing framework conventions and components are reused.
- No duplicate steps or unrelated changes are introduced.
- The result is ready for Code Review, with browser execution left to the next skill.