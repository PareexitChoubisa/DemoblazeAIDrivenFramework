# Roadmap 1: Playwright BDD Framework Development

## Reference and project fit

This plan follows `docs/reference/Roadmap-1-Reference.md`. Its examples use SauceDemo; this repository is a DemoBlaze project, so keep the same framework sequence and standards while using DemoBlaze URLs, behavior, selectors, and test data. Do not copy SauceDemo credentials into this project.

The current project has Playwright Test, TypeScript, `playwright-bdd`, `dotenv`, a root `playwright.config.ts`, two DemoBlaze homepage scenarios, a `HomePage` object, and a typed `homePage` fixture in `src/config/fixtures.ts`. Both scenarios pass in Chromium. No DemoBlaze account credentials are needed for these read-only scenarios.

## Phase 1 — Basic Framework Setup

### Steps

1. **Check prerequisites:** Node.js, npm, VS Code, TypeScript, the Playwright VS Code extension, and a Gherkin-supporting VS Code extension.
2. **Initialize the project:** use Playwright Test with TypeScript and install browsers. Keep feature files under `features/` and implementation code under `src/`.
3. **Install dependencies:** `playwright-bdd`, `dotenv`, `typescript`, and `@types/node`; Playwright Test is installed by the initializer.
4. **Create the framework folders:** `src/pages/`, `src/step-definitions/`, `src/hooks/`, `src/utils/`, `src/config/`, `features/`, `test-data/`, `reports/`, and `screenshots/`.
5. **Configure environment and TypeScript:** use a local `.env` for `BASE_URL` and only required secrets; configure strict TypeScript, `moduleResolution: "Bundler"`, Node types, and include/exclude paths.
6. **Configure Playwright:** keep `playwright.config.ts` as the central config; connect `defineBddConfig`, feature and step paths, environment variables, Chromium, timeouts, reporter, screenshots, and traces.
7. **Write one first feature** for a simple DemoBlaze behavior.
8. **Implement the first flow without a custom fixture:** add a page object and BDD step definitions using the built-in Playwright `page`. Steps create the page object directly.
9. **Generate and run the BDD scenario.** Inspect the configured HTML report, then add related scenarios and reuse existing steps where possible. Use those scenarios to identify repeated page-object setup before introducing custom fixtures.

### Page object and step-definition standards

- Use private locator fields named in `snake_case`.
- Keep one browser action in each page-object action method. Each input method accepts only the value for that input.
- Keep locators private and expose `Locator` getters such as `getPhonesCategory()` or `getFirstProductCard()`.
- Page objects contain locator creation and browser actions. Put `expect` assertions in step definitions so Playwright can retry locator assertions.
- Feature steps describe user behavior; reuse matching registered steps and avoid ambiguous or duplicate definitions.

### Required files

- `package.json` and `package-lock.json`
- `.gitignore` — exclude `.env`, `.features-gen/`, test results, reports, and screenshots; keep the dependency lockfile tracked.
- `.env` — local base URL and only credentials required by a scenario; never commit it.
- `tsconfig.json`
- `playwright.config.ts`
- `features/<flow>.feature`
- `src/pages/<Flow>Page.ts`
- `src/step-definitions/<flow>Steps.ts`
- `src/hooks/`, `src/utils/`, `src/config/`, `test-data/`, `reports/`, and `screenshots/`

### Commands

Run from the project root, one at a time:

```bash
node -v
npm -v
npm init playwright@latest
npm install -D playwright-bdd typescript @types/node
npm install dotenv
npx tsc --noEmit
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

In the initializer, choose TypeScript, `tests/`, and browser installation. Remove starter `tests/` examples when BDD-generated tests are ready to be the only test source.

### Validation

- Confirm prerequisites and package versions are available.
- Confirm the required directories and configuration files exist.
- Confirm `.env` is ignored and `package-lock.json` is not ignored.
- Confirm `npx tsc --noEmit` passes.
- Confirm `npx bddgen` generates the feature's Playwright test.
- Run the scenario in Chromium and inspect its report; verify existing scenarios continue to work after changes.
- Keep credentials out of terminal output and source control.

## Phase 2 — Fixtures and Reusability

### Steps

10. **Create `src/config/fixtures.ts`:** extend the `playwright-bdd` test object with typed page-object fixtures. Construct each page object from Playwright's built-in `page` and scope it to the scenario.
11. **Connect BDD to the custom test object:** include `src/config/fixtures.ts` in `defineBddConfig`'s step paths and export `Given`, `When`, and `Then` from the fixture module.
12. **Update step definitions:** import registrations from `fixtures.ts`, consume injected page objects, remove old `createBdd()` registrations, and keep assertions in the steps.
13. **Regenerate and rerun:** type-check, generate BDD tests, run all relevant scenarios, and inspect the HTML report. Resolve failures before adding more page fixtures.
14. **Extend incrementally:** add Products, Cart, and Checkout page objects and fixtures only when scenarios need them. Use Gherkin `Background` for repeated business steps; use fixtures for reusable dependencies; use hooks for cross-cutting behavior. Prefer Playwright screenshots and traces for evidence.

### Required files

- `src/config/fixtures.ts`
- `playwright.config.ts`
- Updated `src/step-definitions/<flow>Steps.ts`
- Additional page objects, features, steps, and fixture types only as required by new flows

### Commands

```bash
npx tsc --noEmit
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

### Validation

- Confirm BDD generation discovers the fixture module and step definitions without duplicate registrations.
- Confirm injected page objects work and remain scenario-scoped; Playwright's built-in `page` continues to provide browser isolation.
- Confirm all existing and new scenarios pass and reports/evidence are ignored by Git.
- A fixture supplies dependencies; it does not automatically log in or replace Gherkin business steps.

## Current progress

### Phase 1 — Basic Framework Setup

- [x] Initialize Playwright with TypeScript and install browsers; `npx playwright --version` returned `1.65.2`.
- [x] Install `playwright-bdd@9.2.1`, `dotenv@18.0.10`, `typescript@7.0.2`, and `@types/node@26.6.11`.
- [x] Create framework folders, `.env`, `tsconfig.json`, `.gitignore`, and root `playwright.config.ts` for DemoBlaze.
- [x] Create and run the first homepage BDD scenario without a custom fixture; Chromium passed 1 scenario.
- [x] Verify the Playwright and Gherkin VS Code extensions are installed — `code --list-extensions` showed `ms-playwright.playwright` and `alexkrechik.cucumberautocomplete` (the CLI also reported an access warning while creating its log directory).
- [x] Refactor `HomePage` to use private snake_case locator fields, one action per method, and locator getters without assertions.
- [x] Move assertions to step definitions and validate TypeScript — `npx tsc --noEmit` completed successfully.
- [x] Add a second related read-only category-filter scenario.
- [x] Regenerate BDD tests and confirm both scenarios are generated — `npx bddgen` completed and both titles are present in the generated test.
- [x] Rerun both scenarios in Chromium before introducing fixtures — `npx playwright test --project=chromium` passed both scenarios.

**Phase 1 status: Complete.** The framework follows the reference's page-object/assertion conventions and has two passing scenarios before fixture migration.

### Phase 2 — Fixtures and Reusability

- [x] Add the typed `HomePage` fixture and validate TypeScript — `npx tsc --noEmit` completed successfully.
- [x] Configure BDD generation to discover the fixture and validate TypeScript — `playwright.config.ts` includes `src/config/fixtures.ts` in the BDD step paths; `npx tsc --noEmit` completed successfully.
- [x] Migrate step definitions to injected `homePage` and remove old registrations — steps import registrations from `src/config/fixtures.ts`; `npx tsc --noEmit` passed and only the fixture module calls `createBdd()`.
- [x] Regenerate BDD tests and confirm both scenarios use `homePage` — `npx bddgen` completed and the generated file contains both scenarios and the fixture.
- [x] Run all existing scenarios in Chromium and inspect the report — `npx playwright test --project=chromium` passed both scenarios; the HTML report shows 2 expected and 0 unexpected results.
- [x] Keep fixture scope incremental — only `HomePage` is registered; add other page fixtures when an approved flow needs them.

**Phase 2 status: Complete.** The framework now follows both reference phases for the current DemoBlaze scope.
