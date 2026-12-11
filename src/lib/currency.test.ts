import { describe, it, expect } from "vitest";
import {
  asCents,
  toMajorUnits,
  formatMoney,
  addCents,
  subtractCents,
} from "./currency";

describe("asCents", () => {
  it("accepts a whole number", () => {
    expect(asCents(1250)).toBe(1250);
  });

  it("rejects a decimal", () => {
    expect(() => asCents(12.5)).toThrow(/bad amount/);
  });

  it("accepts a refund", () => {
    expect(asCents(-500)).toBe(-500);
  });

  it("rejects an invalid number", () => {
    expect(() => asCents(NaN)).toThrow(/bad amount/);
  });
});

describe("toMajorUnits", () => {
  it("converts zero", () => {
    expect(toMajorUnits(asCents(0))).toBe(0);
  });

  it("converts a negative amount", () => {
    expect(toMajorUnits(asCents(-450))).toBe(-4.5);
  });

  it("converts a typical amount", () => {
    expect(toMajorUnits(asCents(1289))).toBe(12.89);
  });
});

describe("formatMoney", () => {
  it("formats EUR in de-DE", () => {
    expect(formatMoney(asCents(1289), "EUR")).toBe("12,89\u00a0€");
  });

  it("formats USD in en-US", () => {
    expect(formatMoney(asCents(1289), "USD", "en-US")).toBe("$12.89");
  });

  it("formats INR in en-IN with lakh grouping", () => {
    expect(formatMoney(asCents(123456789), "INR", "en-IN")).toBe(
      "₹12,34,567.89",
    );
  });
});

describe("addCents", () => {
  it("adds two cent amounts", () => {
    expect(addCents(asCents(1250), asCents(350))).toBe(1600);
  });

  it("throws on safe integer overflow", () => {
    expect(() =>
      addCents(asCents(Number.MAX_SAFE_INTEGER), asCents(1)),
    ).toThrow(/bad amount/);
  });
});

describe("subtractCents", () => {
  it("subtracts two cent amounts", () => {
    expect(subtractCents(asCents(1250), asCents(350))).toBe(900);
  });

  it("allows a result that goes negative", () => {
    expect(subtractCents(asCents(350), asCents(1250))).toBe(-900);
  });
});