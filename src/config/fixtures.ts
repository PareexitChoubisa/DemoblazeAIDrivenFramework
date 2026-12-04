import { test as base, createBdd } from 'playwright-bdd';
import { HomePage } from '../pages/HomePage';

type FrameworkFixtures = {
  homePage: HomePage;
};

export const test = base.extend<FrameworkFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

export const { Given, When, Then } = createBdd(test);
