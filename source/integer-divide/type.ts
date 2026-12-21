/**
 * How a result between two whole units is rounded:
 * - `half-up`: to the nearest, ties away from zero (commercial rounding, as Portuguese invoices do);
 * - `half-down`: to the nearest, ties toward zero;
 * - `half-even`: to the nearest, ties to the even unit (banker's rounding);
 * - `up`: away from zero; `down`: toward zero;
 * - `ceiling`: toward positive infinity; `floor`: toward negative infinity.
 */
export type RoundingMode = "half-up" | "half-down" | "half-even" | "up" | "down" | "ceiling" | "floor";
