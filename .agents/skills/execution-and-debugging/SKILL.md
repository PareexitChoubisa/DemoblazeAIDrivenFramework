---
name: execution-and-debugging
description: Generate and run reviewed Playwright BDD tests, diagnose failures, apply bounded automation fixes, and report unresolved product or test issues.
---

# Execution and Debugging

## Purpose
Execute reviewed automation and determine whether failures come from tests, environment, or application behavior.

## Input
Reviewed automation, approved scope, Code Review result, and relevant environment configuration.

## Instructions
1. Stop if blocking review findings remain or required environment values are missing.
2. Generate tests with npx bddgen.
3. Run relevant scenarios with npx playwright test --project=chromium.
4. Inspect test output and the HTML report under reports/html-report.
5. For each failure, identify the failing step and determine whether the cause is automation, environment, or application behavior.
6. Fix only an evidenced automation or environment cause within approved scope.
7. After a fix, rerun relevant type-check, generation, and scenarios. Allow one focused fix-and-rerun cycle; stop if the issue remains or needs a product or scope decision.
8. Preserve valid assertions and report likely application defects separately.

## Rules
- Do not change valid assertions merely to get a passing run.
- Do not make product or account changes while debugging.
- Never print secrets from .env; report only whether required values are configured.
- Do not claim success when generation or execution did not complete.

## Output
Scenarios run, generation and execution results, report location, failure causes, fixes and reruns, and unresolved issues.

## Validation criteria
- Commands and results are accurate.
- Failures are classified with evidence and unresolved issues are stated.
- Retries are limited to one focused fix-and-rerun cycle.
- Assertions remain aligned with approved behavior and secrets stay private.