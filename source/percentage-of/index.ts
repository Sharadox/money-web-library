import { divideInteger } from "@sharadox/money-web-library/integer-divide";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";
import { checkBasisPoints } from "@sharadox/money-web-library/basis-point-check";

/**
 * A percentage of an amount, the percentage in basis points (1% is 100, 23% is 2300), rounded to the minor unit
 * (half up by default).
 *
 * @example
 * percentageOf(createMoney(10001, "EUR"), 5000); // €50.01
 */
export function percentageOf(money: Money, basisPoints: number, rounding: RoundingMode = "half-up"): Money {
  checkBasisPoints(basisPoints);
  return createMoney(
    Number(divideInteger(BigInt(money.amount) * BigInt(basisPoints), 10_000n, rounding)),
    money.currency,
  );
}
