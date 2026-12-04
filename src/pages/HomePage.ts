import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  private readonly phonesCategory: Locator;
  private readonly laptopsCategory: Locator;
  private readonly monitorsCategory: Locator;
  private readonly productCards: Locator;

  constructor(private readonly page: Page) {
    this.phonesCategory = page.getByRole('link', { name: 'Phones', exact: true });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops', exact: true });
    this.monitorsCategory = page.getByRole('link', { name: 'Monitors', exact: true });
    this.productCards = page.locator('#tbodyid .card');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async verifyProductCategoriesVisible(): Promise<void> {
    await expect(this.phonesCategory).toBeVisible();
    await expect(this.laptopsCategory).toBeVisible();
    await expect(this.monitorsCategory).toBeVisible();
  }

  async verifyProductsDisplayed(): Promise<void> {
    await expect(this.productCards.first()).toBeVisible();
  }
}
