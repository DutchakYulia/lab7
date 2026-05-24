import { expect, test } from '@playwright/test';
import path from 'node:path';
import { ShopPage } from './pages/shopPage.js';

const shopFixturePath = path.resolve('tests/fixtures/shop.html');

test.describe('UI tests migrated from Puppeteer to Playwright', () => {
  test('opens the shop page and checks the title', async ({ page }) => {
    const shopPage = new ShopPage(page, shopFixturePath);

    await shopPage.open();

    await expect(page).toHaveTitle('QA Shop');
    await expect(page.getByRole('heading', { name: 'QA Shop' })).toBeVisible();
  });

  test('filters products by search text', async ({ page }) => {
    const shopPage = new ShopPage(page, shopFixturePath);

    await shopPage.open();
    await shopPage.search('keyboard');

    await shopPage.expectProductCount(1);
    await shopPage.expectProductVisible('Mechanical Keyboard');
  });

  test('filters products by category', async ({ page }) => {
    const shopPage = new ShopPage(page, shopFixturePath);

    await shopPage.open();
    await shopPage.filterByCategory('workspace');

    await shopPage.expectProductCount(1);
    await shopPage.expectProductVisible('Laptop Stand');
  });
});
