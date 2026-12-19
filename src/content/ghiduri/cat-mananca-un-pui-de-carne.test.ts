import { describe, expect, it } from "vitest";
import {
  ROSS_AS_HATCHED,
  conversion,
  feedKg,
  flock,
  rowAt,
  weekConversion,
} from "./cat-mananca-un-pui-de-carne";

describe("tabelul Ross 308 (pui nesexați)", () => {
  it("indicele de conversie din broșură este consum cumulat / greutate", () => {
    for (const [day, weight, , cumulative, fcr] of ROSS_AS_HATCHED) {
      // the booklet rounds weight and intake to whole grams, so allow 0.005
      expect(Math.abs(cumulative / weight - fcr), `ziua ${day}`).toBeLessThan(0.005);
    }
  });

  it("greutatea și consumul cresc de la o săptămână la alta", () => {
    for (let i = 1; i < ROSS_AS_HATCHED.length; i++) {
      expect(ROSS_AS_HATCHED[i]![1]).toBeGreaterThan(ROSS_AS_HATCHED[i - 1]![1]);
      expect(ROSS_AS_HATCHED[i]![3]).toBeGreaterThan(ROSS_AS_HATCHED[i - 1]![3]);
    }
  });

  it("totaluri pe pui", () => {
    expect(feedKg(6)).toBe(4.586);
    expect(feedKg(7)).toBe(6.115);
    expect(feedKg(8)).toBe(7.733);
    expect(conversion(6)).toBeCloseTo(4586 / 2998, 12);
    expect(rowAt(6).weight).toBe(2998);
  });

  it("furaj pe kg de spor, pe săptămâni", () => {
    expect(weekConversion(7)).toBeCloseTo((6115 - 4586) / (3681 - 2998), 12);
    expect(weekConversion(8)).toBeCloseTo((7733 - 6115) / (4318 - 3681), 12);
    expect(weekConversion(8)).toBeGreaterThan(weekConversion(7));
  });
});

describe("costul unui lot", () => {
  it("20 de pui la 6 săptămâni, 2 lei/kg", () => {
    const r = flock(20, 6, 2);
    expect(r.kg).toBeCloseTo(91.72, 10);
    expect(r.lei).toBeCloseTo(183.44, 10);
    expect(r.leiPerBird).toBeCloseTo(9.172, 10);
    expect(r.leiPerLiveKg).toBeCloseTo(9.172 / 2.998, 10);
  });

  it("costul pe kg viu este indicele de conversie × preț", () => {
    for (const w of [6, 7, 8])
      expect(flock(7, w, 2.5).leiPerLiveKg).toBeCloseTo(conversion(w) * 2.5, 10);
  });
});
