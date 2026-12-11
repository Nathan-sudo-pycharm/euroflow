import { describe, it, expect } from "vitest";
import { ZodError } from "zod";
import { CurrencySchema, CentsSchema } from "./schemas";

describe("CurrencySchema", () => {
  it("accepts a valid currency code", () => {
    expect(CurrencySchema.parse("EUR")).toBe("EUR");
  });

  it("rejects an unsupported currency code", () => {
    expect(() => CurrencySchema.parse("JPY")).toThrow(ZodError);
  });

  it("rejects lowercase currency codes", () => {
    expect(() => CurrencySchema.parse("eur")).toThrow(ZodError);
  });
});

describe("CentsSchema", () => {
  it("accepts zero", () => {
    expect(CentsSchema.parse(0)).toBe(0);
  });

  it("accepts a negative whole number", () => {
    expect(CentsSchema.parse(-500)).toBe(-500);
  });

  it("rejects a decimal", () => {
    expect(() => CentsSchema.parse(12.5)).toThrow(ZodError);
  });

  it("rejects a numeric string", () => {
    expect(() => CentsSchema.parse("1250")).toThrow(ZodError);
  });

  it("rejects NaN", () => {
    expect(() => CentsSchema.parse(NaN)).toThrow(ZodError);
  });
  it("scratch check for edge numbers", () => {
  console.log("Infinity:", CentsSchema.safeParse(Infinity).success);
  console.log("-0:", CentsSchema.safeParse(-0).success);
  console.log("2**53:", CentsSchema.safeParse(2 ** 53).success);
});
});
