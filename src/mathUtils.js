export function calculateDiscountedPrice(price, discountPercent) {
  if (price < 0) {
    throw new Error('Price must be greater than or equal to zero');
  }

  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('Discount must be between 0 and 100');
  }

  return Number((price * (1 - discountPercent / 100)).toFixed(2));
}

export function calculateCartTotal(items) {
  return Number(
    items
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2),
  );
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
