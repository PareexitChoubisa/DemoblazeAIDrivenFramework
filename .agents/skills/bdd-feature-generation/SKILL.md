---
name: bdd-feature-generation
description: Draft readable Gherkin from validated scenarios while reusing existing feature and step wording and avoiding duplicate or ambiguous steps.
---

# BDD Feature Generation

## Purpose
Convert approved scenarios into proposed Gherkin for the project's Playwright BDD suite.

## Input
Validated test scenarios and, when available, existing features and step definitions.

## Instructions
1. Inspect existing features and steps for matching behavior and reusable wording.
2. Draft a concise Feature and Scenarios using Given, When, Then, And, and But where they clarify behavior.
3. Use Background for a genuine common business precondition.
4. Use Scenario Outline and Examples for data variations sharing the same behavior.
5. Identify implemented steps and new step phrases required.
6. Check for duplicate scenarios, ambiguous phrases, and missing outcomes.

## Rules
- Use supplied scenarios as the scope; add no unrequested behavior.
- Return proposed Gherkin and step-reuse notes only.
- Do not create or edit files; that belongs to Automation Implementation.
- Keep selectors and Playwright code out of Gherkin.

## Output
Proposed feature content, criteria mapping, reused step phrases, and new step phrases needed.

## Validation criteria
- Gherkin preserves the supplied scenario meaning.
- Matching existing step wording is reused.
- Background and Scenario Outline are used only when helpful.
- No files are edited and no duplicate or ambiguous steps are proposed.