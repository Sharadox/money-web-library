/** A decimal number held exactly: `units / scale`, the scale a power of ten. */
export interface Decimal {
  units: bigint;
  scale: bigint;
}
