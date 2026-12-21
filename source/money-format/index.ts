import { writeDecimal } from "@sharadox/money-web-library/decimal-write";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Writes an amount the way a locale does, with its currency ("1234,56 €" in Portugal, "€1,234.56" in Britain),
 * exactly, from its minor units. Any `Intl.NumberFormat` option may be added (`currencyDisplay: "code"`…).
 *
 * @example
 * formatMoney(createMoney(123456, "EUR"), "pt-PT"); // "1234,56 €"
 */
export function formatMoney(money: Money, locale: string, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat(locale, { ...options, style: "currency", currency: money.currency }).format(
    writeDecimal(money),
  );
}
