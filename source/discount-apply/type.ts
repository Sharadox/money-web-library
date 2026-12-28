import type { Money } from "@sharadox/money-web-library/money/type";

/** A discount: a percentage of the amount, in basis points (10% is 1000, at most 100%), or a fixed amount. */
export type Discount = { type: "percentage"; basisPoints: number } | { type: "amount"; amount: Money };

/** An amount after its discounts. */
export interface DiscountResult {
  /** What is left, never below zero. */
  amount: Money;
  /** Everything taken off. */
  discount: Money;
  /** What each discount took off, in the order given. */
  discounts: Money[];
}
