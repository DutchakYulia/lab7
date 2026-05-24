import { expect, test } from '@playwright/test';
import path from 'node:path';
import { ShopPage } from './pages/shopPage.js';

const shopFixturePath = path.resolve('tests/fixtures/shop.html');

test.describe('E2E tests migrated to Playwright', () => {
  test('finds a product, adds it to cart and places an order', async ({ page }) => {
    const shopPage = new ShopPage(page, shopFixturePath);

    await shopPage.open();
    await shopPage.search('keyboard');
    await shopPage.addProductToCart('Mechanical Keyboard');
    await shopPage.expectCart(1, 120);
    await shopPage.checkout('Test Student', 'student@example.com');

    await expect(shopPage.orderStatus).toHaveText('Order confirmed for Test Student');
  });
});
