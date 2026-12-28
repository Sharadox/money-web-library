/**
 * The number of digits of a currency's minor unit (2 for the euro, 0 for the yen, 3 for the Bahraini dinar), from
 * the runtime's own currency data.
 *
 * @example
 * currencyDigits("EUR"); // 2
 */
export function currencyDigits(currency: string): number {
  return new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions().maximumFractionDigits!;
}
