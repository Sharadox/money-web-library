import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * The one currency every amount shares; throws a `TypeError` when they differ, as adding euros to dollars is a bug.
 *
 * @example
 * matchCurrency([price, discount]); // "EUR"
 */
export function matchCurrency(amounts: readonly Money[]): string {
  const [first] = amounts;
  if (!first) throw new TypeError("no amount to take a currency from");
  for (const { currency } of amounts)
    if (currency !== first.currency) throw new TypeError(`${currency} can't be mixed with ${first.currency}`);
  return first.currency;
}
