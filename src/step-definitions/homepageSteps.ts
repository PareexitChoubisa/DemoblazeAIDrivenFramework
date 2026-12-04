import { createBdd } from 'playwright-bdd';
import { HomePage } from '../pages/HomePage';

const { Given, Then } = createBdd();

Given('user opens the DemoBlaze home page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
});

Then('product categories should be visible', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.verifyProductCategoriesVisible();
});

Then('products should be displayed', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.verifyProductsDisplayed();
});
