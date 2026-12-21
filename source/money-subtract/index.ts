import { addMoney } from "@sharadox/money-web-library/money-add";
import { negateMoney } from "@sharadox/money-web-library/money-negate";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Subtracts an amount from another of the same currency.
 *
 * @example
 * subtractMoney(total, paid); // what is still owed
 */
export function subtractMoney(from: Money, amount: Money): Money {
  return addMoney(from, negateMoney(amount));
}
