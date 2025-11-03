export function calculateDiscount(price: number, discountPercent: number): number {
  if (!discountPercent || discountPercent <= 0) return 0;
  return (price * discountPercent) / 100;
}