/**
 * Discount Rules:
 * Rule 1: 3+ units of same product → 10% off that product's subtotal
 * Rule 2: Cart total > ₹5000 → additional 5% off final amount
 * Rule 3 (Individual - Option B): Cheapest item in cart gets 50% off
 */
export function useDiscount(cart) {
  // Per-product subtotals before any discount
  const itemSubtotals = cart.map((item) => ({
    id: item.id,
    name: item.name,
    subtotal: item.price * item.quantity,
    quantity: item.quantity,
    price: item.price,
  }));

  // Rule 1: 10% off products with qty >= 3
  let rule1Saving = 0;
  const rule1Details = [];
  itemSubtotals.forEach((item) => {
    if (item.quantity >= 3) {
      const saving = item.subtotal * 0.1;
      rule1Saving += saving;
      rule1Details.push({ name: item.name, saving });
    }
  });

  const afterRule1 = itemSubtotals.reduce((sum, i) => sum + i.subtotal, 0) - rule1Saving;

  // Rule 2: 5% off if total > ₹5000 (applied after rule 1)
  let rule2Saving = 0;
  if (afterRule1 > 5000) {
    rule2Saving = afterRule1 * 0.05;
  }

  const afterRule2 = afterRule1 - rule2Saving;

  // Option B (Individual): Cheapest item 50% off
  let cheapestSaving = 0;
  let cheapestItem = null;
  if (cart.length > 0) {
    cheapestItem = cart.reduce((min, item) =>
      item.price < min.price ? item : min
    );
    cheapestSaving = cheapestItem.price * 0.5;
  }

  const finalAmount = afterRule2 - cheapestSaving;
  const originalTotal = itemSubtotals.reduce((sum, i) => sum + i.subtotal, 0);

  return {
    originalTotal,
    rule1Saving,
    rule1Details,
    rule2Saving,
    cheapestSaving,
    cheapestItem,
    finalAmount: Math.max(finalAmount, 0),
  };
}
