import { describe, it, expect } from "vitest";
import { asCents } from "./currency";
import { toMajorUnits} from "./currency"

describe("asCents", () => {
  it("accepts a whole number", () => {
    expect(asCents(1250)).toBe(1250);
  });
  it("rejects a decimal", () => {
    expect(() => asCents(12.5)).toThrow();
  });
   it("Accept a refunnd", () => {
    expect(asCents(-500)).toBe(-500);
  });
   it("Invalid number", () => {
    expect(() => asCents(NaN)).toThrow();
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