/** An amount of money: whole minor units (cents for the euro) and its ISO 4217 currency code. */
export interface Money {
  /** Whole minor units, a safe integer, negative for credits and refunds. */
  readonly amount: number;
  /** The ISO 4217 code, in upper case ("EUR"). */
  readonly currency: string;
}
