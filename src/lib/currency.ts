export type Cents = number & { readonly __brand: "Cents" };
export const CURRENCIES = ["EUR", "USD", "GBP", "INR"] as const;
export type Currency = (typeof CURRENCIES)[number];

export function asCents(n: number): Cents {
  if (!Number.isSafeInteger(n)) {
    throw new Error(`bad amount ${n}`);
  }
  return n as Cents;
}

export function toMajorUnits(c: Cents): number {
  return c / 100;
}

export function formatMoney(
  c: Cents,
  currency: Currency,
  locale = "de-DE",
): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    toMajorUnits(c),
  );
}

export function addCents(a: Cents, b: Cents): Cents {
  return asCents(a + b);
}

export function subtractCents(a: Cents, b: Cents): Cents {
  return asCents(a - b);
}