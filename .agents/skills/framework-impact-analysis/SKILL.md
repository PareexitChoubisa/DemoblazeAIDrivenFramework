---
name: framework-impact-analysis
description: Analyze proposed Gherkin against the current Playwright BDD project and produce a reuse-focused implementation plan without editing files.
---

# Framework Impact Analysis

## Purpose
Determine how proposed behavior fits the existing framework before automation changes begin.

## Input
Proposed Gherkin and the current repository.

## Instructions
1. Inspect relevant features, step definitions, page objects, fixtures, utilities, test data, and Playwright configuration.
2. Identify reusable components.
3. List files to create or modify and explain why.
4. Describe effects on existing scenarios, dependencies, data, and reports.
5. Record assumptions, risks, and needed clarification or approval.
6. Return an ordered plan for Automation Implementation.

## Rules
- Base findings on repository files; do not assume a component exists.
- Apply Roadmap 1 conventions: private snake_case locators, one browser action per page-object method, locator getters, and assertions in steps.
- Reuse the existing homePage fixture and BDD registrations when relevant.
- Do not edit files or implement the plan.

## Output
Reuse and impact summary, file-by-file plan, validation commands, risks, assumptions, and needed approval or clarification.

## Validation criteria
- Existing components and paths are identified accurately.
- The plan covers the Gherkin without unnecessary framework changes.
- Compatibility and regression risks are explicit.
- No files are modified.