import { expect, test } from "vitest";
import { taxFromNet } from "@sharadox/money-web-library/tax-from-net";
import { createMoney } from "@sharadox/money-web-library/money";

test("computes the tax on an amount without it", () => {
  expect(taxFromNet(createMoney(3333, "EUR"), 2300)).toEqual(createMoney(767, "EUR"));
  expect(taxFromNet(createMoney(9999, "EUR"), 2300)).toEqual(createMoney(2300, "EUR"));
  expect(taxFromNet(createMoney(3333, "EUR"), 2300, "down")).toEqual(createMoney(766, "EUR"));
  expect(() => taxFromNet(createMoney(1, "EUR"), 1.5)).toThrow(RangeError);
});
