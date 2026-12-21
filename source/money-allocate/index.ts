import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Shares an amount in proportion to whole, non-negative weights, so the shares always add up to it exactly: each
 * share is its exact part rounded toward zero, and the units left over go one each to the shares with the largest
 * remainders (the earliest first on a tie). No share is ever of the other sign, or more than a unit from its exact part.
 *
 * @example
 * allocateMoney(createMoney(100, "EUR"), [1, 1, 1]); // €0.34, €0.33, €0.33
 */
export function allocateMoney(total: Money, weights: readonly number[]): Money[] {
  if (weights.length === 0) throw new RangeError("no weights to share by");
  for (const weight of weights)
    if (!Number.isSafeInteger(weight) || weight < 0)
      throw new RangeError(`${weight} is not a whole, non-negative weight`);
  const sum = weights.reduce((all, weight) => all + BigInt(weight), 0n);
  if (sum === 0n) throw new RangeError("the weights add up to zero");
  const sign = total.amount < 0 ? -1n : 1n;
  const amount = BigInt(total.amount) * sign;
  const parts = weights.map((weight, index) => {
    const exact = amount * BigInt(weight);
    return { index, share: exact / sum, remainder: exact % sum };
  });
  let left = amount - parts.reduce((all, part) => all + part.share, 0n);
  const order = [...parts].sort((one, other) =>
    one.remainder === other.remainder ? one.index - other.index : one.remainder > other.remainder ? -1 : 1,
  );
  for (const part of order) {
    if (left === 0n) break;
    part.share += 1n;
    left -= 1n;
  }
  return parts.map((part) => createMoney(Number(part.share * sign), total.currency));
}
