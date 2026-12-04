---
name: code-review
description: Review Playwright BDD changes for correctness, framework conventions, duplication, locator and assertion quality, and TypeScript errors before execution.
---

# Code Review

## Purpose
Find issues in implemented automation before browser tests run.

## Input
Changed automation, approved Gherkin and impact plan, and relevant framework files.

## Instructions
1. Compare the implementation with approved scope and Gherkin.
2. Review reuse, duplicate steps, page-object boundaries, fixture scope, locators, and assertions.
3. Check Roadmap 1 conventions: private snake_case locators, one browser action per page-object method, locator getters, and assertions in steps.
4. Run TypeScript validation with npx tsc --noEmit.
5. Report findings by severity with file/location, impact, and a concrete suggested fix.
6. State whether the change is ready for execution.

## Rules
- Review changed code and relevant context; do not rewrite or expand scope.
- Do not run browser tests; Execution and Debugging handles them after blockers are resolved.
- Treat valid assertions as requirements.
- Distinguish confirmed defects from risks or suggestions.

## Output
Review summary, blocking findings, non-blocking suggestions, TypeScript result, and execution readiness.

## Validation criteria
- Findings are actionable and supported by code.
- TypeScript results are accurate.
- Framework conventions and regression risks are addressed.
- No code is changed and no browser test is run.