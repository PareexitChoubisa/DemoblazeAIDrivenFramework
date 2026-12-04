# SauceDemo Playwright BDD Framework — Step-by-Step Learning Notes

**Framework:** `SauceDemoPlaywrightBDDFramework`  
**Stack:** Playwright Test + TypeScript + `playwright-bdd` + Page Object Model (POM)  
**Approach:** First run one scenario **without a custom fixture**, understand scaling problems, then introduce **custom fixtures**.  
**Main configuration:** Keep `playwright.config.ts`; no `cucumber.js` or separate Cucumber runner is required.

> These are implementation notes based on our discussion. Commands are intended for your local VS Code terminal; they have not been executed against your local project.

---

## Stage 1 — Create the project

Run commands **one by one**:

```bash
node -v
```
Checks Node.js installation.

```bash
npm -v
```
Checks npm installation.

```bash
mkdir SauceDemoPlaywrightBDDFramework
```
Creates the project directory.

```bash
cd SauceDemoPlaywrightBDDFramework
```
Enters the project directory.

```bash
npm init playwright@latest
```
Initializes Playwright. Choose **TypeScript**, test folder `tests`, and **install browsers**. You may choose GitHub Actions if needed.

```bash
npm install -D playwright-bdd
```
Adds Gherkin BDD support to the native Playwright runner.

```bash
npm install dotenv
```
Loads variables from `.env`.

```bash
npm install -D @types/node
```
Provides types for Node.js globals such as `process`.

```bash
code .
```
Opens the project in VS Code.

**Optional dependencies (not required for the first scenario):**

```bash
npm install -D cross-env
npm install -D allure-playwright allure-commandline
```
`cross-env` helps with cross-platform environment-specific scripts. `allure-playwright` integrates Allure with the Playwright runner; `allure-commandline` generates reports (a compatible Java runtime may be needed). Do **not** install `ts-node` or `allure-cucumberjs` for this native Playwright-runner approach.

---

## Stage 2 — Create the folder structure

Use the `src/` folder for implementation code and keep feature files at the project root.

**Commands (Git Bash / macOS / Linux):**

```bash
mkdir -p src/pages
mkdir -p src/step-definitions
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/config
mkdir -p features
mkdir -p test-data
mkdir -p reports
mkdir -p screenshots
```

**Windows PowerShell alternative:**

```powershell
New-Item -ItemType Directory -Force src/pages,src/step-definitions,src/hooks,src/utils,src/config,features,test-data,reports,screenshots
```

**Initial structure (before custom fixtures):**

```text
SauceDemoPlaywrightBDDFramework/
├── features/
│   └── login.feature
├── src/
│   ├── pages/
│   │   └── LoginPage.ts
│   ├── step-definitions/
│   │   └── loginSteps.ts
│   ├── hooks/                  # reserved for later
│   ├── utils/                  # reserved for later
│   └── config/                 # fixtures.ts added later
├── test-data/
├── reports/
├── screenshots/
├── .env
├── .gitignore
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

The initializer may also create `tests/` with sample tests. Remove the examples when you are ready to run only BDD-generated tests.

---

## Stage 3 — Fix TypeScript and environment setup

We encountered two VS Code errors:

1. **Cannot find name `process`** — install `@types/node` and include `node` in `types`.
2. **Cannot resolve side-effect import `dotenv/config`** — switch from legacy `moduleResolution: Node` to modern `Bundler` and pair it with `module: ESNext`.

**Create `tsconfig.json` in the root:**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "types": ["node"],
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts", "playwright.config.ts"],
  "exclude": ["node_modules", ".features-gen", "reports", "test-results"]
}
```

**Create `.env` in the root:**

```dotenv
BASE_URL=https://www.saucedemo.com/
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
```

**Important Windows issue from our login screenshot:** `USERNAME` is often already a Windows environment variable. `dotenv` does not override an existing variable by default, so `process.env.USERNAME` may contain your Windows account name rather than `standard_user`. Use distinct names such as `SAUCE_USERNAME` and `SAUCE_PASSWORD`.

**Verify TypeScript:**

```bash
npx tsc --noEmit
```

If VS Code still shows stale errors: `Ctrl+Shift+P` → **TypeScript: Restart TS Server**.

---

## Stage 4 — Configure `playwright.config.ts` (without custom fixtures)

Replace the starter configuration with:

```typescript
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import 'dotenv/config';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'src/step-definitions/**/*.ts',
});

export default defineConfig({
  testDir,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
```

**Why keep this file?** The Playwright runner reads it for browser projects, URL, retries (if configured), timeouts, screenshots, traces, and reporters. `defineBddConfig` connects `.feature` files and step implementations to Playwright.

---

## Stage 5 — Create the Page Object Model

**File:** `src/pages/LoginPage.ts`

```typescript
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly productsTitle: Locator;
  private readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.productsTitle = page.locator('.title');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async enterCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async verifyProductsPage() {
    await expect(this.productsTitle).toHaveText('Products');
  }

  async verifyLoginError() {
    await expect(this.errorMessage).toBeVisible();
  }
}
```

**Purpose:** Keep page selectors and actions in one place. Step definitions describe *what* the scenario does; the Page Object implements *how*.

---

## Stage 6 — Write the first BDD feature

**File:** `features/login.feature`

```gherkin
Feature: SauceDemo Login Functionality

  @smoke
  Scenario: Login with valid credentials
    Given user navigates to SauceDemo login page
    When user enters valid username and password
    And user clicks on login button
    Then user should see the products page
```

**Purpose:** A readable Gherkin scenario with Given / When / Then steps.

---

## Stage 7 — Implement steps WITHOUT a custom fixture

**File:** `src/step-definitions/loginSteps.ts`

```typescript
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('user navigates to SauceDemo login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  if (!username || !password) {
    throw new Error('Set SAUCE_USERNAME and SAUCE_PASSWORD in .env');
  }
  await loginPage.enterCredentials(username, password);
});

When('user clicks on login button', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLogin();
});

Then('user should see the products page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.verifyProductsPage();
});
```

**What is happening?** `createBdd()` defines BDD steps. Each step receives the **built-in** Playwright `page` fixture, and each step manually creates a `LoginPage` object. This is a deliberate teaching stage; it is valid for a small framework.

---

## Stage 8 — Generate, execute, and inspect the first scenario

Run these **one by one**:

```bash
npx tsc --noEmit
```
Checks TypeScript errors.

```bash
npx bddgen
```
Generates Playwright tests from the Gherkin feature and step definitions.

```bash
npx playwright test --project=chromium
```
Executes the scenario in Chromium. `headless: false` in the configuration opens a visible browser.

```bash
npx playwright show-report reports/html-report
```
Opens the Playwright HTML report.

**Expected behavior:** Navigate to SauceDemo → enter `standard_user` / `secret_sauce` → click Login → verify `Products`. This is an expected outcome, not a claim that your local test passed.

### Troubleshooting: Login rejected unexpectedly

Our screenshot showed an unexpected username (`232338`) and a SauceDemo login error. The likely cause was using the generic Windows `USERNAME` environment variable.

- Keep `.env` names `SAUCE_USERNAME` and `SAUCE_PASSWORD`.
- Read these exact names in step definitions.
- Keep `import 'dotenv/config'` in `playwright.config.ts`.
- Do not print passwords to the terminal. If needed, print only `process.env.SAUCE_USERNAME` and whether a password is configured.
- Regenerate with `npx bddgen`, then rerun the test.

---

## Stage 9 — Add more scenarios: understand the scaling problem

Example additional scenarios (these need their own step definitions before they can run):

```gherkin
  @regression
  Scenario: Login with invalid credentials
    Given user navigates to SauceDemo login page
    When user enters invalid username and password
    And user clicks on login button
    Then user should see an error message

  @regression
  Scenario: Login with locked out user
    Given user navigates to SauceDemo login page
    When user enters locked out user credentials
    And user clicks on login button
    Then user should see locked out error message
```

**Problem A — Repeated Page Object construction:**

```typescript
Given('...', async ({ page }) => {
  const loginPage = new LoginPage(page);
  // ...
});

When('...', async ({ page }) => {
  const loginPage = new LoginPage(page);
  // ...
});
```

This repetition is not usually a performance problem, but it is extra boilerplate.

**Problem B — More pages:** Products, Cart, Checkout, and other steps may each manually instantiate multiple POM classes.

**Problem C — Reusable dependencies:** When tests need page objects, API helpers, test data builders, or other services, their initialization becomes scattered across steps.

**Important clarification:** The built-in Playwright `page` fixture already provides per-test isolation. **Custom fixtures do not fix a missing browser isolation problem**; they provide organized, reusable dependency creation and lifecycle management.

---

## Stage 10 — Introduce custom fixtures

Now create **`src/config/fixtures.ts`**:

```typescript
import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export const { Given, When, Then } = createBdd(test);
```

**Explanation:**

1. `base.extend<MyFixtures>` registers a custom `loginPage` dependency.
2. Playwright supplies the built-in `page` fixture.
3. `new LoginPage(page)` creates the POM instance.
4. `await use(loginPage)` makes it available to the scenario's steps.
5. Playwright handles the fixture lifecycle. Each test gets its own fixture instance when requested.

### Update `playwright.config.ts`

Change only the BDD `steps` setting:

```typescript
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: [
    'src/config/fixtures.ts',
    'src/step-definitions/**/*.ts',
  ],
});
```

### Replace `src/step-definitions/loginSteps.ts`

```typescript
import { Given, When, Then } from '../config/fixtures';

Given('user navigates to SauceDemo login page', async ({ loginPage }) => {
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ loginPage }) => {
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  if (!username || !password) {
    throw new Error('Set SAUCE_USERNAME and SAUCE_PASSWORD in .env');
  }
  await loginPage.enterCredentials(username, password);
});

When('user clicks on login button', async ({ loginPage }) => {
  await loginPage.clickLogin();
});

Then('user should see the products page', async ({ loginPage }) => {
  await loginPage.verifyProductsPage();
});
```

**Before:** Each step uses `{ page }` and manually creates `new LoginPage(page)`.

**After:** Each step uses `{ loginPage }`, and the fixture provides the POM object automatically.

**Note:** Do not keep the old `createBdd()` step registrations alongside the new ones; replace them to avoid duplicate step definitions.

---

## Stage 11 — Execute again WITH the fixture

```bash
npx tsc --noEmit
```
Checks TypeScript types.

```bash
npx bddgen
```
Regenerates BDD tests after fixture changes.

```bash
npx playwright test --project=chromium
```
Runs the same valid login scenario with injected `loginPage`.

```bash
npx playwright show-report reports/html-report
```
Reviews the results.

---

## Stage 12 — Before vs. after comparison

| Aspect | Without custom fixtures | With custom fixtures |
|---|---|---|
| Browser/page | Built-in Playwright `page` | Same built-in `page` |
| POM creation | `new LoginPage(page)` in each step | Centralized in `fixtures.ts` |
| Step definitions | More setup code | Focus on business actions |
| Adding Products/Cart POMs | Manually instantiate | Define additional fixtures |
| Test isolation | Already provided by Playwright | Still provided by Playwright |
| Best use | Simple learning example | Larger maintainable framework |

**Lifecycle:** Scenario starts → built-in `page` is created → custom `loginPage` is constructed when requested → step definitions use it → scenario completes → Playwright tears down test-scoped fixtures and browser context.

**Fixture vs hook vs Background:**

- **Gherkin `Background`:** Repeats business-level steps before each scenario in the feature, such as navigating to the login page.
- **Playwright custom fixture:** Supplies reusable objects and manages their setup/teardown lifecycle.
- **Before/After hook:** Runs cross-cutting logic around scenarios (e.g., logging or additional evidence capture). Use Playwright's built-in screenshot and trace options where possible.

A fixture is **not** the same as automatically logging in. Our example deliberately keeps login as a normal UI action performed by the Gherkin steps.

---

## Stage 13 — Optional reporting and scripts

For basic HTML reporting, `playwright.config.ts` already has the HTML reporter.

If you installed Allure, you can add another reporter entry:

```typescript
['allure-playwright', { resultsDir: 'reports/allure-results' }]
```

Then execute:

```bash
npx bddgen
npx playwright test
npx allure generate reports/allure-results --clean -o reports/allure-report
npx allure open reports/allure-report
```

Optional npm scripts to add inside the existing `scripts` object of `package.json`:

```json
{
  "bddgen": "bddgen",
  "test:bdd": "bddgen && playwright test",
  "test:bdd:headed": "bddgen && playwright test --headed",
  "test:bdd:smoke": "bddgen && playwright test --grep @smoke",
  "test:bdd:report": "playwright show-report reports/html-report"
}
```

These are **entries to merge** into `scripts`, not a replacement for the entire `package.json`.

Add generated artifacts and secrets to `.gitignore`:

```gitignore
node_modules/
.env
reports/
screenshots/
test-results/
playwright-report/
.features-gen/
```

---

## Stage 14 — What to implement next

1. Add negative login scenarios with corresponding POM methods and step definitions.
2. Add Products page verification and sorting scenarios.
3. Add Cart: add, remove, badge updates, and empty cart.
4. Add Checkout scenarios.
5. Extend `fixtures.ts` with `productsPage`, `cartPage`, and `checkoutPage` as needed.
6. Introduce hooks and reporting improvements without introducing automatic login.

**Core takeaway:** Learn the flow with one test using the built-in `page`; once you see repeated Page Object initialization, introduce a custom fixture to centralize dependency creation. Throughout the framework, `playwright.config.ts` remains the main Playwright configuration file.
