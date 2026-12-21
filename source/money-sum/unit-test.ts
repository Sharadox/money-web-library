import { expect, test } from "vitest";
import { sumMoney } from "@sharadox/money-web-library/money-sum";
import { createMoney } from "@sharadox/money-web-library/money";

test("sums a list, which may be empty", () => {
  expect(sumMoney([], "EUR")).toEqual(createMoney(0, "EUR"));
  expect(sumMoney([createMoney(3, "EUR"), createMoney(4, "EUR")], "EUR")).toEqual(createMoney(7, "EUR"));
});

test("refuses a list in another currency", () => {
  expect(() => sumMoney([createMoney(3, "USD")], "EUR")).toThrow(TypeError);
});
