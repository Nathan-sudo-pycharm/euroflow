export type Cents = number & { readonly __brand: "Cents" };
export const CURRENCIES = ["EUR", "USD", "GBP", "INR"] as const; //The ISO 4217 currency code for the Japanese yen is JPY (numeric code 392)
export type Currency = (typeof CURRENCIES)[number];


export function asCents(n: number): Cents {
  if ( !Number.isSafeInteger(n)) {

        throw new Error (`bad amount ${n}`);

}
  return n as Cents;
}

export function toMajorUnits(c: Cents): number {
  return c / 100;
}