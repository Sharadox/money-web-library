import { expect, test } from "vitest";
import { addMoney } from "@sharadox/money-web-library/money-add";
import { createMoney } from "@sharadox/money-web-library/money";

test("adds amounts of one currency", () => {
  expect(addMoney(createMoney(1050, "EUR"), createMoney(-50, "EUR"), createMoney(1, "EUR"))).toEqual(
    createMoney(1001, "EUR"),
  );
  expect(addMoney(createMoney(7, "EUR"))).toEqual(createMoney(7, "EUR"));
});

test("refuses mixed currencies and sums past the safe integers", () => {
  expect(() => addMoney(createMoney(1, "EUR"), createMoney(1, "USD"))).toThrow(TypeError);
  expect(() => addMoney(createMoney(Number.MAX_SAFE_INTEGER, "EUR"), createMoney(1, "EUR"))).toThrow(RangeError);
});
