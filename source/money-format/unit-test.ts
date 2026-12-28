import { expect, test } from "vitest";
import { formatMoney } from "@sharadox/money-web-library/money-format";
import { createMoney } from "@sharadox/money-web-library/money";

test("writes an amount the locale's way, with its currency", () => {
  expect(formatMoney(createMoney(123456, "EUR"), "pt-PT")).toBe("1234,56\u00a0€");
  expect(formatMoney(createMoney(12345678, "EUR"), "pt-PT")).toBe("123\u00a0456,78\u00a0€");
  expect(formatMoney(createMoney(123456, "EUR"), "en-GB")).toBe("€1,234.56");
  expect(formatMoney(createMoney(-5, "EUR"), "en-GB")).toBe("-€0.05");
  expect(formatMoney(createMoney(1234, "JPY"), "en-US")).toBe("¥1,234");
  expect(formatMoney(createMoney(1234, "BHD"), "en-US", { currencyDisplay: "code" })).toBe("BHD\u00a01.234");
  expect(formatMoney(createMoney(Number.MAX_SAFE_INTEGER, "EUR"), "en-GB")).toBe("€90,071,992,547,409.91");
});
