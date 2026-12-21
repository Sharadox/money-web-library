import { readDecimal } from "@sharadox/money-web-library/decimal-read";
import { divideInteger } from "@sharadox/money-web-library/integer-divide";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Multiplies an amount by a quantity (whole or decimal, as a number or a string) exactly, then rounds once to the
 * minor unit (half up by default).
 *
 * @example
 * multiplyMoney(createMoney(1999, "EUR"), 2.5); // €49.98 (2.5 m of fabric at €19.99)
 */
export function multiplyMoney(money: Money, factor: number | string, rounding: RoundingMode = "half-up"): Money {
  const { units, scale } = readDecimal(factor);
  return createMoney(Number(divideInteger(BigInt(money.amount) * units, scale, rounding)), money.currency);
}
