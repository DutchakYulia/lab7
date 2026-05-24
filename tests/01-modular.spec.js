import { expect, test } from '@playwright/test';
import {
  calculateCartTotal,
  calculateDiscountedPrice,
  isValidEmail,
} from '../src/mathUtils.js';

test.describe('modular tests migrated from Jest to Playwright', () => {
  test('calculates a discounted price', () => {
    expect(calculateDiscountedPrice(120, 25)).toBe(90);
  });

  test('calculates cart total from reusable business logic', () => {
    const items = [
      { price: 120, quantity: 1 },
      { price: 45, quantity: 2 },
    ];

    expect(calculateCartTotal(items)).toBe(210);
  });

  test('validates customer email format', () => {
    expect(isValidEmail('student@example.com')).toBeTruthy();
    expect(isValidEmail('student.example.com')).toBeFalsy();
  });

  test('rejects invalid discounts', () => {
    expect(() => calculateDiscountedPrice(100, 120)).toThrow(
      'Discount must be between 0 and 100',
    );
  });
});
