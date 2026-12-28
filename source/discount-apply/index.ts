import { checkBasisPoints } from "@sharadox/money-web-library/basis-point-check";
import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";
import { percentageOf } from "@sharadox/money-web-library/percentage-of";
import type { Discount, DiscountResult } from "@sharadox/money-web-library/discount-apply/type";

/**
 * Takes discounts off an amount: the percentages first, each of what is left after the previous ones, in order;
 * then the fixed amounts. A discount never takes more than is left, so the result never goes below zero.
 *
 * @example
 * applyDiscounts(createMoney(10000, "EUR"), [{ type: "percentage", basisPoints: 1000 }, { type: "amount", amount: createMoney(500, "EUR") }]);
 * // { amount: €85.00, discount: €15.00, discounts: [€10.00, €5.00] }
 */
export function applyDiscounts(
  amount: Money,
  discounts: readonly Discount[],
  rounding: RoundingMode = "half-up",
): DiscountResult {
  for (const discount of discounts)
    if (discount.type === "percentage") checkBasisPoints(discount.basisPoints, 10_000);
    else {
      matchCurrency([amount, discount.amount]);
      if (discount.amount.amount < 0) throw new RangeError("a discount can't be negative");
    }
  const taken: number[] = discounts.map(() => 0);
  let left = Math.max(amount.amount, 0);
  const take = (index: number, value: number) => {
    taken[index] = Math.min(value, left);
    left -= taken[index];
  };
  discounts.forEach((discount, index) => {
    if (discount.type === "percentage")
      take(index, percentageOf(createMoney(left, amount.currency), discount.basisPoints, rounding).amount);
  });
  discounts.forEach((discount, index) => {
    if (discount.type === "amount") take(index, discount.amount.amount);
  });
  const total = taken.reduce((sum, value) => sum + value, 0);
  return {
    amount: createMoney(amount.amount - total, amount.currency),
    discount: createMoney(total, amount.currency),
    discounts: taken.map((value) => createMoney(value, amount.currency)),
  };
}
