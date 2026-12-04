# Roadmap 2: AI-Driven Reusable Skills

## Project analysis

- `docs/reference/Roadmap-1-Reference.md` is now available. This plan follows both Roadmap 1 and Roadmap 2 references, adapting the SauceDemo examples to this repository's DemoBlaze application.
- `docs/reference/Roadmap-2-Reference.md` defines seven independent skills and their input/output flow; this roadmap follows that scope.
- The existing framework is Playwright Test + TypeScript + `playwright-bdd`, configured in `playwright.config.ts`.
- The project has two DemoBlaze homepage scenarios, a `HomePage` page object, and a scenario-scoped `homePage` fixture in `src/config/fixtures.ts`.
- Roadmap 1 conventions apply to Skill 5: private `snake_case` locator fields, one browser action per method, locator getters, and assertions in step definitions rather than page objects.
- No `.agents/skills/` directory exists. The seven skill files will be added there.
- Roadmap 3 covers central agent orchestration. This roadmap creates and validates the seven skills only; it does not create `AGENTS.md` or orchestration files.

## Goal and skill structure

Create seven independent, reusable `SKILL.md` files. Each skill must have YAML frontmatter (`name` and `description`) and the same core sections: Purpose, Input, Instructions, Rules, Output, and Validation criteria.

```text
.agents/skills/
├── requirement-analysis/SKILL.md
├── test-scenario-design/SKILL.md
├── bdd-feature-generation/SKILL.md
├── framework-impact-analysis/SKILL.md
├── automation-implementation/SKILL.md
├── code-review/SKILL.md
└── execution-and-debugging/SKILL.md
```

| Skill | Input | Output |
|---|---|---|
| Requirement Analysis | Business requirement | Requirement summary, acceptance criteria, assumptions, dependencies, and critical questions |
| Test Scenario Design | Analysed requirement | Positive, negative, and edge scenarios mapped to acceptance criteria |
| BDD Feature Generation | Validated scenarios | Proposed Gherkin content; feature-file edits are left to Skill 5 |
| Framework Impact Analysis | Proposed Gherkin and existing framework | Reuse/impact analysis and implementation plan |
| Automation Implementation | Validated implementation plan and Gherkin | Implemented framework changes within the approved scope |
| Code Review | Implemented automation | Review findings, blocking issues, and review summary |
| Execution and Debugging | Reviewed automation | Test results, failure causes, fixes/retries, and execution summary |

## Phase 1 — Set up common skill standards

### Steps

1. Create the seven skill directories under `.agents/skills/`.
2. Define the shared `SKILL.md` format: frontmatter; purpose; required inputs; ordered instructions; rules; expected output; validation criteria.
3. Make each description say when the skill should be used, so a future agent can select it from a task.
4. Keep each skill focused on its responsibility and usable without the other six.

### Command

PowerShell from the project root:

```powershell
New-Item -ItemType Directory -Force `
  .agents/skills/requirement-analysis, `
  .agents/skills/test-scenario-design, `
  .agents/skills/bdd-feature-generation, `
  .agents/skills/framework-impact-analysis, `
  .agents/skills/automation-implementation, `
  .agents/skills/code-review, `
  .agents/skills/execution-and-debugging
```

### Validation

- Confirm all seven directories exist and each contains one `SKILL.md`.
- Check each frontmatter block has a unique `name` and a useful `description`.
- Check all seven files use the shared sections and define one clear output.

## Phase 2 — Write the requirement and BDD design skills

### Skill 1: Requirement Analysis

**File:** `.agents/skills/requirement-analysis/SKILL.md`

1. Define input as a business requirement plus any available product context.
2. Instruct the skill to extract goals and acceptance criteria, list assumptions and dependencies, identify gaps, and ask about critical missing information.
3. Require a concise requirement summary as output.
4. Prohibit inventing product behavior or writing automation code.

### Skill 2: Test Scenario Design

**File:** `.agents/skills/test-scenario-design/SKILL.md`

1. Take the requirement summary and acceptance criteria as input.
2. Design positive, negative, and relevant edge scenarios.
3. Map each scenario to one or more acceptance criteria and call out uncovered criteria.
4. Return scenarios only; do not write Gherkin or modify files.

### Skill 3: BDD Feature Generation

**File:** `.agents/skills/bdd-feature-generation/SKILL.md`

1. Take validated test scenarios as input.
2. Propose readable Gherkin using Feature, Scenario, and Background or Scenario Outline only when appropriate.
3. Inspect existing feature files and step definitions for reusable wording and duplicates.
4. Return proposed feature content only. Actual feature-file changes belong to Skill 5.

### Validation

Use one small DemoBlaze requirement as a sample input and validate each skill separately:

- Skill 1 produces criteria, assumptions, dependencies, and any critical questions without inventing behavior.
- Skill 2 maps scenarios to those criteria and exposes coverage gaps.
- Skill 3 produces valid, readable Gherkin that reuses current step wording where suitable and proposes no file edits.

## Phase 3 — Write the framework analysis and implementation skills

### Skill 4: Framework Impact Analysis

**File:** `.agents/skills/framework-impact-analysis/SKILL.md`

1. Take proposed Gherkin and the current framework as input.
2. Inspect existing features, page objects, step definitions, configuration, fixtures, utilities, and test data.
3. Identify reusable code, files to create or change, risks, and effects on existing scenarios.
4. Return an ordered implementation plan. Do not edit files.

### Skill 5: Automation Implementation

**File:** `.agents/skills/automation-implementation/SKILL.md`

1. Require a validated implementation plan and approved Gherkin as input.
2. Implement only the agreed scope in the existing project structure: `features/`, `src/pages/`, `src/step-definitions/`, `src/config/`, `src/utils/`, or `test-data/` as needed.
3. Reuse existing page objects, steps, fixtures, and utilities; avoid duplicate steps and unnecessary framework changes.
4. Follow Roadmap 1 page-object conventions: private `snake_case` locators, one browser action per method, one value per input method, locator getters, and assertions in step definitions.
5. Reuse the existing `homePage` custom fixture and `playwright-bdd` configuration; add fixtures only for page objects required by the approved flow.
6. Report changed files and implementation choices. Leave review and test execution to Skills 6 and 7.

### Validation

- Skill 4 identifies the current homepage feature, `HomePage`, existing step definitions, and BDD configuration correctly; its plan distinguishes reused files from new files.
- Skill 5 implements only a small validated sample plan, reuses existing framework pieces, and reports the files changed.
- Confirm Skill 4 proposes while Skill 5 implements; they must not take over each other's responsibility.

## Phase 4 — Write the review and execution skills

### Skill 6: Code Review

**File:** `.agents/skills/code-review/SKILL.md`

1. Review implemented automation for Roadmap 1 conventions, duplication, locator quality, step-level assertions, maintainability, and scope.
2. Run or require TypeScript validation with `npx tsc --noEmit`.
3. Report findings by severity, including blocking issues and suggested fixes.
4. Do not execute the browser suite; require blocking review findings to be resolved before Skill 7.

### Skill 7: Execution and Debugging

**File:** `.agents/skills/execution-and-debugging/SKILL.md`

1. Take reviewed automation as input.
2. Generate BDD tests and run the relevant Playwright scenarios:

   ```bash
   npx bddgen
   npx playwright test --project=chromium
   ```

3. Inspect the report, analyze failures, and identify the root cause before proposing a fix.
4. Retry only after an automation-related fix; keep retries limited and report unresolved failures.
5. Preserve valid assertions. Report likely application defects separately from automation issues.
6. Return the executed scope, results, failure analysis, changes/retries, and remaining issues.

### Validation

- Skill 6 finds a seeded review issue, checks TypeScript, and reports it without running browser tests.
- Skill 7 can generate and run a reviewed BDD change, distinguish an automation failure from a product failure, and produce an accurate execution summary.
- Confirm Skill 7 does not weaken valid assertions just to obtain a passing result.
- Use the configured HTML report path `reports/html-report` when inspecting test results.

## Phase 5 — Validate and finalize all seven skills

### Steps

1. Validate every skill independently with representative input and its expected output type.
2. Check input/output handoffs: requirement summary → scenarios → proposed Gherkin → framework plan → implementation → review → execution summary.
3. Recheck framework compatibility against the actual DemoBlaze project and its current files.
4. Fix unclear instructions, duplicated responsibilities, and assumptions that do not match the framework.
5. Confirm all seven skills are reusable independently and finalize their `SKILL.md` files.

### Completion checks

- Seven skill files exist at the planned paths and have valid frontmatter.
- Each skill has a clear trigger, input, bounded responsibility, output, rules, and validation criteria.
- Skills 1–4 analyze or propose; only Skill 5 changes automation files; Skill 6 reviews; Skill 7 executes and debugs.
- The seven outputs can be passed to the next skill without changing their meaning.
- No `AGENTS.md`, orchestration workflow, or automatic skill coordination is added here; those belong to Roadmap 3.

## Implementation progress

### Phase 1 — AI Skills Setup

- [x] Review the distinction and responsibilities of prompts, skills, and agents using the Roadmap 2 reference.
- [x] Create the seven skill directories and apply the shared `SKILL.md` contract — created all seven files with PowerShell and confirmed the required sections. The bundled Python initializer and quick validator are unavailable because this environment has no Python runtime; validate frontmatter and content with PowerShell checks instead.

### Phase 2 — Requirement and Test Design Skills

- [x] Create and validate `requirement-analysis/SKILL.md` — frontmatter and required sections pass the PowerShell fallback check; instructions separate facts, assumptions, and blocking questions.
- [x] Create and validate `test-scenario-design/SKILL.md` — frontmatter and required sections pass the PowerShell fallback check; scenarios map to criteria and remain separate from Gherkin and implementation.
- [x] Create and validate `bdd-feature-generation/SKILL.md` — frontmatter and required sections pass; the skill proposes Gherkin and step-reuse notes without editing files.

**Phase 2 status: Complete.**

### Phase 3 — Framework Analysis and Implementation Skills

- [x] Create and validate `framework-impact-analysis/SKILL.md` — frontmatter and contract pass; it requires repository inspection, Roadmap 1 conventions, and a plan-only output.
- [x] Create and validate `automation-implementation/SKILL.md` — frontmatter and contract pass; it is bounded to an approved plan and includes the current POM, fixture, and assertion standards.

**Phase 3 status: Complete.**

### Phase 4 — Review and Execution Skills

- [x] Create and validate `code-review/SKILL.md` — frontmatter and contract pass; review scope stops before browser execution and requires actionable findings with TypeScript results.
- [x] Create and validate `execution-and-debugging/SKILL.md` — frontmatter and contract pass; it separates test, environment, and application failures and limits fix-and-rerun to one focused cycle.

**Phase 4 status: Complete.**

### Phase 5 — Individual Skill Validation

- [x] Validate each skill's frontmatter and required sections; manually review its scope and input/output contract. The bundled Python validator could not run because Python is unavailable; PowerShell checks were used.
- [x] Review the seven skill handoffs and responsibility boundaries against one sample DemoBlaze product-details requirement.
- [x] Validate TypeScript review command — `npx tsc --noEmit` completed successfully.
- [x] Validate BDD generation command — `npx bddgen` completed successfully.
- [x] Validate Chromium execution and report inspection — `npx playwright test --project=chromium` passed both scenarios; the HTML report shows 2 expected and 0 unexpected results.

**Phase 5 status: Complete.** All seven skills were checked individually and the current framework's type-check, generation, and execution commands passed.

**Status: Complete.** Seven skill files are present under `.agents/skills/`. The bundled quick validator was unavailable because Python is not installed; frontmatter, required sections, placeholders, scope, and handoffs were checked with PowerShell and manual review.
