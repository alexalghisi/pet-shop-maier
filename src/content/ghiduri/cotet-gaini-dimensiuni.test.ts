import { describe, expect, it } from "vitest";
import {
  areaM2,
  BACKYARD,
  DIRECTIVE,
  floorM2,
  litterM2,
  nests,
  ORGANIC,
  perchM,
  squareSide,
  troughM,
} from "./cotet-gaini-dimensiuni";

describe("valorile din norme", () => {
  it("sunt cele din Directiva 1999/74/CE art. 4 și din Reg. (UE) 2020/464 anexa I partea IV", () => {
    expect(DIRECTIVE).toMatchObject({ hensPerM2: 9, perchCm: 15, hensPerNest: 7, feederCm: 10 });
    expect(DIRECTIVE).toMatchObject({ drinkerCm: 2.5, hensPerNipple: 10, litterCm2: 250 });
    expect(ORGANIC).toEqual({ hensPerM2: 6, perchCm: 18, hensPerNest: 7, outdoorM2: 4 });
    expect(BACKYARD).toEqual({ indoorM2: [0.15, 0.2], outdoorM2: [0.75, 1] });
  });
});

describe("dimensiunile cotețului", () => {
  it("împarte numărul de găini la densitate", () => {
    expect(floorM2(9, DIRECTIVE.hensPerM2)).toBe(1);
    expect(floorM2(10, DIRECTIVE.hensPerM2)).toBeCloseTo(1.111, 3);
    expect(floorM2(10, ORGANIC.hensPerM2)).toBeCloseTo(1.667, 3);
    expect(floorM2(50, ORGANIC.hensPerM2)).toBeCloseTo(8.333, 3);
  });

  it("calculează stinghia și jgheabul în metri", () => {
    expect(perchM(10, 15)).toBeCloseTo(1.5, 10);
    expect(perchM(10, 18)).toBeCloseTo(1.8, 10);
    expect(perchM(50, 18)).toBeCloseTo(9, 10);
    expect(troughM(20, 10)).toBeCloseTo(2, 10);
    expect(troughM(20, 2.5)).toBeCloseTo(0.5, 10);
  });

  it("rotunjește cuibarele în sus", () => {
    expect([5, 7, 8, 10, 20, 50].map((n) => nests(n, 7))).toEqual([1, 1, 2, 2, 3, 8]);
    expect(nests(20, 4)).toBe(5);
  });

  it("ia la așternut cea mai mare dintre cele două condiții", () => {
    // 10 hens: 250 cm² × 10 = 0.25 m²; a third of 1.11 m² = 0.37 m².
    expect(litterM2(10, floorM2(10, 9))).toBeCloseTo(10 / 9 / 3, 10);
    // On a floor smaller than the directive allows, the per-hen rule wins.
    expect(litterM2(10, 0.6)).toBeCloseTo(0.25, 10);
  });

  it("calculează padocul și latura pătratului", () => {
    expect(areaM2(10, ORGANIC.outdoorM2)).toBe(40);
    expect(areaM2(50, ORGANIC.outdoorM2)).toBe(200);
    expect(areaM2(20, 0.75)).toBeCloseTo(15, 10);
    expect(squareSide(floorM2(10, 6))).toBeCloseTo(1.291, 3);
  });
});
