import { currencyDigits } from "@sharadox/money-web-library/currency-digits";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * An amount as an exact decimal string in its currency's major unit, for `Intl.NumberFormat`, fields and exports.
 *
 * @example
 * writeDecimal(createMoney(-5, "EUR")); // "-0.05"
 */
export function writeDecimal({ amount, currency }: Money): `${number}` {
  const digits = currencyDigits(currency);
  const whole = String(Math.abs(amount)).padStart(digits + 1, "0");
  const point = whole.length - digits;
  return `${amount < 0 ? "-" : ""}${whole.slice(0, point)}${digits ? "." : ""}${whole.slice(point)}` as `${number}`;
}
