/** A tax rate a company uses, named by a kebab-case identifier its words translate. */
export interface TaxRate {
  identifier: string;
  /** The rate in basis points (23% is 2300). */
  basisPoints: number;
}
