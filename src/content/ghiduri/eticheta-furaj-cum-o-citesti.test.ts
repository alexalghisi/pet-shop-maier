import { describe, expect, it } from "vitest";
import { toleranceRange } from "./eticheta-furaj-cum-o-citesti";

describe("toleranțele din anexa IV partea A", () => {
  it("proteină: 12,5 % relativ între 8 și 24, puncte absolute în afară", () => {
    expect(toleranceRange("protein", 16)).toEqual({ min: 14, max: 18 });
    expect(toleranceRange("protein", 8)).toEqual({ min: 7, max: 9 });
    expect(toleranceRange("protein", 24)).toEqual({ min: 21, max: 27 });
    expect(toleranceRange("protein", 30)).toEqual({ min: 27, max: 33 });
    expect(toleranceRange("protein", 6)).toEqual({ min: 5, max: 7 });
  });

  it("calciu: marjă diferită în jos și în sus", () => {
    const r = toleranceRange("calcium", 3.5);
    expect(r.min).toBeCloseTo(2.45, 10);
    expect(r.max).toBeCloseTo(5.6, 10);
    const low = toleranceRange("calcium", 0.9);
    expect(low.min).toBeCloseTo(0.6, 10);
    expect(low.max).toBeCloseTo(1.5, 10);
  });

  it("fibre și cenușă", () => {
    expect(toleranceRange("fibre", 5)).toEqual({ min: 3.25, max: 6.75 });
    expect(toleranceRange("ash", 12)).toEqual({ min: 9, max: 13.5 });
  });
});
