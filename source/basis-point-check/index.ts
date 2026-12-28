/**
 * Throws a `RangeError` unless a rate in basis points (1% is 100) is a whole number from 0 to `maximum`.
 *
 * @example
 * checkBasisPoints(discount.basisPoints, 10_000); // a discount is at most 100%
 */
export function checkBasisPoints(basisPoints: number, maximum = Number.MAX_SAFE_INTEGER): void {
  if (!Number.isSafeInteger(basisPoints) || basisPoints < 0 || basisPoints > maximum)
    throw new RangeError(`${basisPoints} is not a whole number of basis points from 0 to ${maximum}`);
}
