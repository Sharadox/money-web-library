import { addMoney } from "@sharadox/money-web-library/money-add";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Sums a list of amounts, which may be empty (zero in the currency given).
 *
 * @example
 * sumMoney(lines.map((line) => line.total), "EUR");
 */
export function sumMoney(amounts: readonly Money[], currency: string): Money {
  return addMoney(createMoney(0, currency), ...amounts);
}
