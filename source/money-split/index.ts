import { checkBasisPoints } from "@sharadox/money-web-library/basis-point-check";
import { allocateMoney } from "@sharadox/money-web-library/money-allocate";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Splits a total by percentages in basis points that add up to 100% (10,000), such as a payment schedule's 50% deposit
 * and 50% on delivery; the shares always add up to the total (see `allocateMoney`).
 *
 * @example
 * splitMoney(createMoney(10001, "EUR"), [5000, 5000]); // €50.01, €50.00
 */
export function splitMoney(total: Money, basisPoints: readonly number[]): Money[] {
  for (const part of basisPoints) checkBasisPoints(part, 10_000);
  const sum = basisPoints.reduce((all, part) => all + part, 0);
  if (sum !== 10_000) throw new RangeError(`the percentages add up to ${sum / 100}%, not 100%`);
  return allocateMoney(total, basisPoints);
}
