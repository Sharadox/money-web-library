import { expect, test } from "vitest";
import { checkBasisPoints } from "@sharadox/money-web-library/basis-point-check";

test("lets whole, non-negative basis points through, up to a maximum when given", () => {
  expect(() => checkBasisPoints(0)).not.toThrow();
  expect(() => checkBasisPoints(10_000, 10_000)).not.toThrow();
  expect(() => checkBasisPoints(10_001, 10_000)).toThrow(RangeError);
  expect(() => checkBasisPoints(-1)).toThrow(RangeError);
  expect(() => checkBasisPoints(1.5)).toThrow(RangeError);
});
