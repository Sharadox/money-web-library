import { expect, test } from "vitest";
import { writeDecimal } from "@sharadox/money-web-library/decimal-write";
import { createMoney } from "@sharadox/money-web-library/money";

test("writes an amount as an exact decimal in its currency's major unit", () => {
  expect(writeDecimal(createMoney(123456, "EUR"))).toBe("1234.56");
  expect(writeDecimal(createMoney(-5, "EUR"))).toBe("-0.05");
  expect(writeDecimal(createMoney(0, "EUR"))).toBe("0.00");
  expect(writeDecimal(createMoney(1234, "JPY"))).toBe("1234");
  expect(writeDecimal(createMoney(1, "BHD"))).toBe("0.001");
});
