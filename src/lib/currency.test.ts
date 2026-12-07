import { describe, it, expect } from "vitest";
import { asCents } from "./currency";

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