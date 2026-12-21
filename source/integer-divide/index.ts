import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";

/**
 * Divides two integers exactly and rounds the quotient to a whole number by the given mode (half up by default).
 *
 * @example
 * divideInteger(5n, 2n); // 3n
 * divideInteger(5n, 2n, "half-even"); // 2n
 */
export function divideInteger(numerator: bigint, denominator: bigint, rounding: RoundingMode = "half-up"): bigint {
  if (denominator === 0n) throw new RangeError("division by zero");
  const negative = numerator < 0n !== denominator < 0n;
  const top = numerator < 0n ? -numerator : numerator;
  const bottom = denominator < 0n ? -denominator : denominator;
  const quotient = top / bottom;
  const remainder = top % bottom;
  if (remainder === 0n) return negative ? -quotient : quotient;
  const twice = remainder * 2n;
  const away = {
    "half-up": twice >= bottom,
    "half-down": twice > bottom,
    "half-even": twice > bottom || (twice === bottom && quotient % 2n === 1n),
    up: true,
    down: false,
    ceiling: !negative,
    floor: negative,
  }[rounding];
  const magnitude = away ? quotient + 1n : quotient;
  return negative ? -magnitude : magnitude;
}
