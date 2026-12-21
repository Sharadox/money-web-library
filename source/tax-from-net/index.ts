import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import { percentageOf } from "@sharadox/money-web-library/percentage-of";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * The tax on an amount that doesn't include it, at a rate in basis points (23% is 2300), rounded to the minor unit
 * (half up by default).
 *
 * @example
 * taxFromNet(createMoney(3333, "EUR"), 2300); // €7.67
 */
export function taxFromNet(net: Money, basisPoints: number, rounding: RoundingMode = "half-up"): Money {
  return percentageOf(net, basisPoints, rounding);
}
