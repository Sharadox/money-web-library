import { checkBasisPoints } from "@sharadox/money-web-library/basis-point-check";
import { divideInteger } from "@sharadox/money-web-library/integer-divide";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * The tax inside an amount that includes it, at a rate in basis points (23% is 2300): `gross × rate / (100% + rate)`,
 * rounded to the minor unit (half up by default). The net is the gross minus this.
 *
 * @example
 * taxFromGross(createMoney(12300, "EUR"), 2300); // €23.00
 */
export function taxFromGross(gross: Money, basisPoints: number, rounding: RoundingMode = "half-up"): Money {
  checkBasisPoints(basisPoints);
  const tax = divideInteger(BigInt(gross.amount) * BigInt(basisPoints), 10_000n + BigInt(basisPoints), rounding);
  return createMoney(Number(tax), gross.currency);
}
