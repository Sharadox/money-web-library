import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * The same amount with the other sign (a refund of a payment).
 *
 * @example
 * negateMoney(createMoney(500, "EUR")); // -€5.00
 */
export function negateMoney(money: Money): Money {
  return createMoney(-money.amount, money.currency);
}
