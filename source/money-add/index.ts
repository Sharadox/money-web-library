import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Adds amounts of one currency.
 *
 * @example
 * addMoney(createMoney(1000, "EUR"), createMoney(50, "EUR")); // €10.50
 */
export function addMoney(first: Money, ...rest: Money[]): Money {
  const currency = matchCurrency([first, ...rest]);
  return createMoney(
    rest.reduce((sum, { amount }) => sum + amount, first.amount),
    currency,
  );
}
