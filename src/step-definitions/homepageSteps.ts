import { expect } from '@playwright/test';
import { Given, When, Then } from '../config/fixtures';

Given('user opens the DemoBlaze home page', async ({ homePage }) => {
  await homePage.navigate();
});

Then('product categories should be visible', async ({ homePage }) => {
  await expect(homePage.getPhonesCategory()).toBeVisible();
  await expect(homePage.getLaptopsCategory()).toBeVisible();
  await expect(homePage.getMonitorsCategory()).toBeVisible();
});

Then('products should be displayed', async ({ homePage }) => {
  await expect(homePage.getFirstProductCard()).toBeVisible();
});

When('user selects the Phones category', async ({ homePage }) => {
  await homePage.selectPhonesCategory();
});
