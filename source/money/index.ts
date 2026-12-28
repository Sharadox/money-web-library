import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * An amount of money in whole minor units (cents for the euro), so sums never drift the way decimal fractions do.
 *
 * @example
 * createMoney(1050, "EUR"); // { amount: 1050, currency: "EUR" }, €10.50
 */
export function createMoney(amount: number, currency: string): Money {
  if (!Number.isSafeInteger(amount)) throw new RangeError(`${amount} is not a whole number of minor units`);
  if (!/^[a-z]{3}$/i.test(currency)) throw new RangeError(`"${currency}" is not an ISO 4217 currency code`);
  return { amount: amount === 0 ? 0 : amount, currency: currency.toUpperCase() };
}
