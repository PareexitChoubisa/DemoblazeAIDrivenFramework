---
name: test-scenario-design
description: Convert analyzed requirements and acceptance criteria into mapped positive, negative, and relevant edge-case test scenarios.
---

# Test Scenario Design

## Purpose
Create a concise test scenario set that covers the analyzed requirement.

## Input
A requirement analysis summary with acceptance criteria, assumptions, and resolved questions.

## Instructions
1. Check that the input is sufficient; identify blocking gaps if it is not.
2. Propose positive, negative, and relevant edge-case scenarios.
3. Map each scenario to acceptance-criteria IDs.
4. Identify duplicate scenarios and criteria with no coverage.
5. Keep scenarios focused on user-visible behavior, preconditions, actions, and expected outcomes.

## Rules
- Do not invent behavior beyond the analysis.
- Do not write Gherkin or modify files.
- Avoid selectors, classes, or automation details.
- Label out-of-scope cases rather than silently adding them.

## Output
A scenario list with ID, title, type, preconditions, action, expected result, and criteria mapping, followed by coverage gaps and assumptions requiring confirmation.

## Validation criteria
- Positive, negative, and relevant edge cases are considered.
- Every scenario maps to at least one criterion.
- Uncovered criteria are called out.
- Scenarios are distinct, behavior-focused, and contain no Gherkin or code.