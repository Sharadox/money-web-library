import { expect, test } from "vitest";
import { negateMoney } from "@sharadox/money-web-library/money-negate";
import { createMoney } from "@sharadox/money-web-library/money";

test("turns an amount's sign, never giving a negative zero", () => {
  expect(negateMoney(createMoney(5, "EUR"))).toEqual(createMoney(-5, "EUR"));
  expect(Object.is(negateMoney(createMoney(0, "EUR")).amount, 0)).toBe(true);
});
