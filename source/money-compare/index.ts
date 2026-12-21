import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Orders two amounts of one currency: -1, 0 or 1, for `sort`.
 *
 * @example
 * payments.sort((one, other) => compareMoney(one.amount, other.amount));
 */
export function compareMoney(one: Money, other: Money): -1 | 0 | 1 {
  matchCurrency([one, other]);
  return one.amount < other.amount ? -1 : one.amount > other.amount ? 1 : 0;
}
