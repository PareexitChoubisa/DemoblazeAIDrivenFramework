# Roadmap 1: Framework Development

## Current project state

- `README.md` identifies this as a DemoBlaze Playwright framework.
- `docs/reference/Roadmap1_SauceDemo_Playwright_BDD_Step_by_Step_Notes.md` describes a Playwright + TypeScript + `playwright-bdd` learning path using SauceDemo.
- There is no `package.json`, Playwright configuration, TypeScript configuration, application code, feature, or test implementation yet.
- The requested `docs/reference/Roadmap-1-Reference.md` was not found. This roadmap follows the available step-by-step notes and the project README.

**Before implementation:** confirm the application under test. This plan assumes DemoBlaze, based on the README. Use the available notes for the framework sequence, but replace SauceDemo URLs, credentials, page names, selectors, and expected behavior with DemoBlaze equivalents. Do not copy SauceDemo credentials into the DemoBlaze setup.

## Phase 1 — Initialize the project

### Steps

1. Check that Node.js and npm are available.
2. Initialize Playwright with TypeScript, the `tests` directory, and browser installation.
3. Add `playwright-bdd`, `dotenv`, and `@types/node`.
4. Open the project in VS Code.

### Commands

Run from the project root, one at a time:

```bash
node -v
npm -v
npm init playwright@latest
npm install -D playwright-bdd
npm install dotenv
npm install -D @types/node
code .
```

In the Playwright initializer, choose TypeScript, `tests` as the test folder, and install browsers. Optional GitHub Actions setup can be skipped.

### Required files

- `package.json` and lockfile
- `playwright.config.ts`
- `tsconfig.json` — add and configure in Phase 2; the Playwright initializer did not generate it in this project.
- `.gitignore`
- Playwright-created `tests/` files (remove starter examples when the BDD scenario is ready)

### Validation

- `node -v` and `npm -v` print installed versions.
- Playwright initialization and dependency installation complete successfully.
- `npx playwright --version` prints the installed Playwright version.

## Phase 2 — Create the framework structure and configuration

### Steps

1. Create folders for page objects, BDD steps, fixtures/configuration, features, test data, and reports.
2. Add the TypeScript compiler (missing from the Phase 1 initializer dependencies), then configure TypeScript for Node types and modern module resolution.
3. Add the DemoBlaze base URL and any required test credentials to a local `.env` file.
4. Ensure secrets and generated files are ignored by Git.
5. Configure Playwright and `playwright-bdd` in `playwright.config.ts`.

### Commands

PowerShell from the project root:

```powershell
New-Item -ItemType Directory -Force src/pages,src/step-definitions,src/hooks,src/utils,src/config,features,test-data,reports,screenshots
```

Install the compiler because `npm ls typescript --depth=0` confirmed it is not present:

```bash
npm install -D typescript
```

After creating configuration files:

```bash
npx tsc --noEmit
```

### Required files

- `src/pages/` — page objects
- `src/step-definitions/` — BDD step definitions
- `src/hooks/` — reserved for later cross-cutting hooks
- `src/utils/` — reserved for shared utilities
- `src/config/` — custom fixtures added in Phase 5
- `features/` — Gherkin features
- `test-data/` — non-secret test data
- `reports/` and `screenshots/` — generated output locations
- `tsconfig.json` — strict TypeScript configuration, `module: "ESNext"`, `moduleResolution: "Bundler"`, and Node types
- `.env` — local URL and credentials, excluded from Git
- `.gitignore` — includes `.env`, `node_modules/`, reports, screenshots, test results, and `.features-gen/`
- `playwright.config.ts` — BDD feature/step paths, browser project, timeouts, base URL, failure evidence, and HTML reporter

### Validation

- `npx tsc --noEmit` completes without TypeScript errors.
- Confirm `.env` is ignored by Git and is not committed.
- Confirm the configured base URL points to DemoBlaze before adding page selectors.

## Phase 3 — Build and run one BDD scenario without custom fixtures

Start with one simple, stable DemoBlaze user flow. The available notes use login as the example, but the selected flow and assertions must match the actual DemoBlaze site.

### Steps

1. Create a page object that owns the page selectors, navigation, actions, and assertions.
2. Write one Gherkin feature with a single scenario.
3. Implement its step definitions using `createBdd()` and Playwright's built-in `page` fixture.
4. Instantiate the page object in the steps. This is the intentional first version before introducing a custom fixture.
5. Generate and run the BDD test, then inspect the report.

### Required files

- `src/pages/<FirstFlow>Page.ts`
- `features/<first-flow>.feature`
- `src/step-definitions/<first-flow>Steps.ts`
- `playwright.config.ts` — BDD paths should include `features/**/*.feature` and `src/step-definitions/**/*.ts`

### Commands

Run one at a time:

```bash
npx tsc --noEmit
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

### Validation

- TypeScript compilation succeeds.
- `npx bddgen` generates Playwright tests from the feature and step definitions.
- The scenario runs in Chromium and its assertions match the selected DemoBlaze flow.
- The HTML report is available for inspection; screenshots and traces are retained on failure as configured.
- Do not log passwords or other secrets in terminal output.

## Phase 4 — Add scenarios and identify repeated setup

### Steps

1. Add a small number of related scenarios, such as valid/invalid input or another behavior on the same page.
2. Add corresponding page-object methods and step definitions.
3. Review step definitions for repeated page-object construction and setup.
4. Keep built-in Playwright fixtures responsible for per-test browser/page isolation; custom fixtures will organize reusable dependencies.

### Required files

- Existing feature file(s) under `features/`
- Existing page object(s) under `src/pages/`
- Existing step definitions under `src/step-definitions/`

### Validation

- Run `npx tsc --noEmit`, `npx bddgen`, and `npx playwright test --project=chromium`.
- Confirm each scenario expresses an observable behavior and passes independently.
- Confirm no duplicate BDD step registrations were introduced.

## Phase 5 — Introduce custom fixtures

### Steps

1. Create a typed custom fixture that extends `playwright-bdd`'s test object.
2. Provide the first page object through a fixture, constructed from Playwright's built-in `page`.
3. Export `Given`, `When`, and `Then` from the fixture module.
4. Update `playwright.config.ts` so BDD generation discovers the fixture module and step definitions.
5. Change step definitions to use the injected page-object fixture; remove the old `createBdd()` registrations.

### Required files

- `src/config/fixtures.ts`
- `src/step-definitions/<first-flow>Steps.ts`
- `playwright.config.ts`

### Validation

- Run `npx tsc --noEmit`, `npx bddgen`, and `npx playwright test --project=chromium`.
- Confirm generated scenarios use the injected fixture and still pass.
- Confirm each scenario receives its own Playwright page and fixture instance.

## Phase 6 — Add scripts and extend the framework incrementally

### Steps

1. Add npm scripts for BDD generation, normal/headed runs, smoke runs, and report viewing.
2. Add page objects and fixtures only as new DemoBlaze flows require them.
3. Add hooks or reporting integrations only when a concrete need arises. Playwright's HTML reporter is the initial reporting option; Allure is optional.
4. Keep feature language focused on user behavior and keep selectors/actions in page objects.

### Required files

- `package.json` — merge scripts into its existing `scripts` object
- New `src/pages/`, `src/step-definitions/`, and `features/` files for each added flow
- `src/config/fixtures.ts` — additional page-object fixtures when needed
- `.gitignore` — updated if new generated outputs are introduced

### Validation

- Run the relevant npm script and confirm it generates tests before execution.
- Run the affected scenarios and inspect the HTML report.
- Confirm generated reports, test results, screenshots, traces, and `.env` remain untracked.

## Implementation order at a glance

1. Confirm DemoBlaze as the application under test and map the first flow.
2. Initialize Playwright, TypeScript, and `playwright-bdd`.
3. Add folders, environment configuration, and Playwright configuration.
4. Implement and run one scenario using the built-in `page` fixture.
5. Add a few scenarios and observe repeated setup.
6. Introduce custom fixtures and rerun the same scenarios.
7. Add scripts and expand to more pages and flows as needed.

## Progress

### Phase 1 — Initialize the project

- [x] Check Node.js version — `node -v` returned `v24.21.0`.
- [x] Check npm version — `npm -v` returned `11.19.0`.
- [x] Initialize Playwright with TypeScript and install browsers — selected TypeScript, `tests/`, browser installation, and no GitHub Actions workflow. The first cache-only attempt failed (`ENOTCACHED`); retry completed successfully with registry access.
- Validation: `npx playwright --version` returned `1.65.2`; generated `package.json`, `package-lock.json`, `.gitignore`, `playwright.config.ts`, and `tests/example.spec.ts` are present.
- [x] Install `playwright-bdd` — `npm ls playwright-bdd --depth=0` confirms `playwright-bdd@9.2.1`.
- [x] Install `dotenv` — `npm ls dotenv --depth=0` confirms `dotenv@18.0.10`.
- [x] Install `@types/node` — already included by the Playwright initializer; explicit retry completed successfully. `npm ls @types/node --depth=0` confirms `@types/node@26.6.11`.
- [x] Open the project in VS Code — `code .` launched against the workspace; `code --version` returned `1.149.0` and VS Code processes are present. The CLI also printed a Crashpad access warning.
- [x] Phase 1 validation — `npm ls --depth=0` confirms `@playwright/test@1.65.2`, `@types/node@26.6.11`, `dotenv@18.0.10`, and `playwright-bdd@9.2.1`; `npx playwright install --list` lists browser builds for the project Playwright version.

**Phase 1 status: Complete.**

### Phase 2 — Create the framework structure and configuration

- [x] Create framework folders and validate them — PowerShell created all nine planned directories; `Test-Path` confirmed each exists.
- [x] Install TypeScript and validate the compiler dependency — `npm ls typescript --depth=0` confirms `typescript@7.0.2`.
- [x] Configure `tsconfig.json` and validate TypeScript — `npx tsc --noEmit` completed successfully.
- [x] Create local `.env` with DemoBlaze base URL and validate the value — contains `BASE_URL=https://www.demoblaze.com/`; no credentials were needed/configured in this phase.
- [x] Update `.gitignore` for secrets and generated files — `git check-ignore -v` confirms `.env`, reports, screenshots, test results, and `.features-gen/` are ignored. Removed an existing `package-lock.json` ignore rule so the dependency lockfile can be committed.
- [x] Configure Playwright and `playwright-bdd` — BDD feature/step paths, Chromium, DemoBlaze base URL, timeouts, HTML reporting, and failure evidence are configured. `npx tsc --noEmit` passed. `npx playwright test --list --project=chromium` loaded the config but found zero tests, as expected before Phase 3 adds a feature.
- [x] Run Phase 2 validation — TypeScript passed; `.env` is ignored; the configured base URL is `https://www.demoblaze.com/`.

**Phase 2 status: Complete.** Phase 3 has not started.

### Phase 3 — Build and run one BDD scenario without custom fixtures

Chosen first flow: open the DemoBlaze homepage and verify the product categories and product cards. This is read-only and does not require test account credentials.

- [x] Create the home page object and validate its TypeScript — `npx tsc --noEmit` completed successfully.
- [x] Write the Gherkin feature — `features/homepage.feature` contains one scenario with the planned Given/Then steps.
- [x] Implement step definitions with the built-in `page` fixture and validate TypeScript — steps use `createBdd()` and manually construct `HomePage`; `npx tsc --noEmit` completed successfully.
- [x] Generate the BDD test and validate the generated file — `npx bddgen` completed and generated `.features-gen/features/homepage.feature.spec.js` with the scenario steps.
- [x] Remove the Playwright starter example and confirm the BDD files remain — `tests/example.spec.ts` was already absent; verified the generated BDD test remains.
- [x] Run the Chromium scenario and inspect its report — the initial sandboxed attempt stopped at worker spawn (`EPERM`); the retry passed 1 Chromium scenario. The embedded HTML report confirms 1 expected, 0 unexpected, 0 flaky, and 0 skipped.

**Phase 3 status: Complete.** The first scenario uses Playwright's built-in `page` fixture; custom fixtures have not been introduced.
