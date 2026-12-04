import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  private readonly phones_category: Locator;
  private readonly laptops_category: Locator;
  private readonly monitors_category: Locator;
  private readonly product_cards: Locator;

  constructor(private readonly page: Page) {
    this.phones_category = page.getByRole('link', { name: 'Phones', exact: true });
    this.laptops_category = page.getByRole('link', { name: 'Laptops', exact: true });
    this.monitors_category = page.getByRole('link', { name: 'Monitors', exact: true });
    this.product_cards = page.locator('#tbodyid .card');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async selectPhonesCategory(): Promise<void> {
    await this.phones_category.click();
  }

  getPhonesCategory(): Locator {
    return this.phones_category;
  }

  getLaptopsCategory(): Locator {
    return this.laptops_category;
  }

  getMonitorsCategory(): Locator {
    return this.monitors_category;
  }

  getFirstProductCard(): Locator {
    return this.product_cards.first();
  }
}
