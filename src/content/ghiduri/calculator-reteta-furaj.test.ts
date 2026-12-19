import { describe, expect, it } from "vitest";
import {
  FEEDS,
  asFed,
  mixProtein,
  pearson,
  pearsonWithFixed,
  protein,
} from "./calculator-reteta-furaj";

describe("compoziția ca atare", () => {
  it("porumb: 9,4 % din 86,3 % substanță uscată", () => {
    expect(asFed(FEEDS.porumb.dm, FEEDS.porumb.cpDm)).toBe(8.11);
    expect(protein("srotSoia")).toBe(43.41);
    expect(protein("tarate")).toBe(15.05);
    expect(protein("grau")).toBe(10.96);
    expect(protein("srotFloare")).toBe(27.83);
  });
});

describe("pătratul lui Pearson", () => {
  it("porumb + șrot de soia la 16 %", () => {
    const r = pearson(8.11, 43.41, 16)!;
    expect(r.partsA).toBeCloseTo(27.41, 10);
    expect(r.partsB).toBeCloseTo(7.89, 10);
    expect(r.shareB).toBeCloseTo(7.89 / 35.3, 10);
    // the mix really has the target protein
    expect(
      mixProtein([
        { pct: r.shareA * 100, cp: 8.11 },
        { pct: r.shareB * 100, cp: 43.41 },
      ]),
    ).toBeCloseTo(16, 10);
  });

  it("nu depinde de ordinea ingredientelor", () => {
    const x = pearson(8.11, 30, 16)!;
    const y = pearson(30, 8.11, 16)!;
    expect(x.shareA).toBeCloseTo(y.shareB, 12);
    expect(x.shareB).toBeCloseTo(0.3604, 4);
  });

  it("refuză o țintă în afara intervalului", () => {
    expect(pearson(8.11, 43.41, 8)).toBeNull();
    expect(pearson(8.11, 43.41, 45)).toBeNull();
    expect(pearson(10, 10, 10)).toBeNull();
  });

  it("orice țintă din interval este atinsă exact", () => {
    for (let t = 9; t <= 43; t += 0.5) {
      const r = pearson(8.11, 43.41, t)!;
      expect(r.shareA + r.shareB).toBeCloseTo(1, 12);
      expect(r.shareA * 8.11 + r.shareB * 43.41).toBeCloseTo(t, 10);
    }
  });
});

describe("trei ingrediente", () => {
  it("10 % tărâțe, restul porumb și șrot, 16 %", () => {
    const r = pearsonWithFixed(10, 15.05, 8.11, 43.41, 16)!;
    expect(r.rest).toBe(90);
    expect(r.restTarget).toBeCloseTo((16 - 1.505) / 0.9, 10);
    expect(r.pctA + r.pctB).toBeCloseTo(90, 10);
    expect(
      mixProtein([
        { pct: 10, cp: 15.05 },
        { pct: r.pctA, cp: 8.11 },
        { pct: r.pctB, cp: 43.41 },
      ]),
    ).toBeCloseTo(16, 10);
  });

  it("media ponderată nu cere total 100", () => {
    expect(
      mixProtein([
        { pct: 39, cp: 8 },
        { pct: 11, cp: 44 },
      ]),
    ).toBeCloseTo((39 * 8 + 11 * 44) / 50, 12);
    expect(mixProtein([])).toBe(0);
  });
});
