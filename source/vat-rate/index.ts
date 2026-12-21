import type { TaxRate } from "@sharadox/money-web-library/vat-rate/type";

/**
 * Portugal's mainland VAT rates (Código do IVA, article 18): normal 23%, intermediate 13%, reduced 6%, and exempt.
 * Other places and later changes are configuration: pass your own `TaxRate` list.
 *
 * @example
 * PORTUGAL_VAT_RATES.find(({ identifier }) => identifier === "normal")!.basisPoints; // 2300
 */
export const PORTUGAL_VAT_RATES: readonly TaxRate[] = [
  { identifier: "normal", basisPoints: 2300 },
  { identifier: "intermediate", basisPoints: 1300 },
  { identifier: "reduced", basisPoints: 600 },
  { identifier: "exempt", basisPoints: 0 },
];
