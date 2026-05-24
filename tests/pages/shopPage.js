import { expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

export class ShopPage {
  constructor(page, fixturePath) {
    this.page = page;
    this.fixturePath = fixturePath;
    this.searchInput = page.getByLabel('Search products');
    this.categorySelect = page.getByLabel('Category');
    this.productCards = page.getByTestId('product-card');
    this.cartCount = page.locator('#cart-count');
    this.cartTotal = page.locator('#cart-total');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.fullNameInput = page.getByLabel('Full name');
    this.emailInput = page.getByLabel('Email');
    this.placeOrderButton = page.getByRole('button', { name: 'Place order' });
    this.orderStatus = page.getByRole('status');
  }

  async open() {
    await this.page.setContent(await readFile(this.fixturePath, 'utf8'));
  }

  async search(productName) {
    await this.searchInput.fill(productName);
  }

  async filterByCategory(category) {
    await this.categorySelect.selectOption(category);
  }

  async addProductToCart(productName) {
    const card = this.productCards.filter({ hasText: productName });
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }

  async expectProductVisible(productName) {
    await expect(this.productCards.filter({ hasText: productName })).toBeVisible();
  }

  async expectProductCount(count) {
    await expect(this.productCards).toHaveCount(count);
  }

  async expectCart(count, total) {
    await expect(this.cartCount).toHaveText(String(count));
    await expect(this.cartTotal).toHaveText(String(total));
  }

  async checkout(name, email) {
    await this.checkoutButton.click();
    await this.fullNameInput.fill(name);
    await this.emailInput.fill(email);
    await this.placeOrderButton.click();
  }
}
