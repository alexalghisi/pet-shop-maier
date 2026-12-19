import { describe, expect, it } from "vitest";
import { FEEDS as CALC_FEEDS, protein as calcProtein } from "./calculator-reteta-furaj";
import {
  CARBONATE_CA,
  FEEDS,
  NEEDS,
  TARGET,
  calcium,
  cerealBase,
  concentrateLines,
  concentrateRecipe,
  mealRecipe,
  protein,
  totals,
} from "./reteta-furaj-gaini-ouatoare";

describe("aceleași compoziții ca la calculatorul de rețete", () => {
  it("substanța uscată și proteina coincid", () => {
    for (const k of Object.keys(CALC_FEEDS) as (keyof typeof CALC_FEEDS)[]) {
      expect(FEEDS[k].dm).toBe(CALC_FEEDS[k].dm);
      expect(FEEDS[k].cpDm).toBe(CALC_FEEDS[k].cpDm);
      expect(protein(k)).toBe(calcProtein(k));
    }
  });

  it("calciul ca atare", () => {
    expect(calcium("porumb")).toBe(0.043);
    expect(calcium("srotSoia")).toBe(0.342);
    expect(calcium("srotFloare")).toBe(0.382);
  });
});

describe("cerințele din tabel", () => {
  it("corespund aceleiași nevoi zilnice la orice consum", () => {
    NEEDS.intake.forEach((g, i) => {
      expect((NEEDS.brown.protein[i]! * g) / 100).toBeCloseTo(18, 0);
      expect((NEEDS.brown.calcium[i]! * g) / 100).toBeCloseTo(4, 1);
      expect((NEEDS.white.protein[i]! * g) / 100).toBeCloseTo(15, 0);
      expect((NEEDS.white.calcium[i]! * g) / 100).toBeCloseTo(3.3, 1);
    });
  });
});

describe("rețeta cu șroturi", () => {
  const t = totals(mealRecipe());

  it("are 100 kg și atinge țintele de proteină, calciu și lizină", () => {
    expect(t.kg).toBe(100);
    // 41·8,11 + 20·10,96 + 21·43,41 + 7·27,83 = 1658,13
    expect(t.protein).toBeCloseTo(16.5813, 4);
    // 41·0,043 + 20·0,061 + 21·0,342 + 7·0,382 + 10·38,7 = 399,839
    expect(t.calcium).toBeCloseTo(3.99839, 5);
    expect(t.protein).toBeGreaterThanOrEqual(TARGET.protein);
    expect(t.calcium).toBeGreaterThanOrEqual(TARGET.calcium);
    expect(t.lysine).toBeGreaterThanOrEqual(TARGET.lysine);
  });

  it("rămâne sub cerința de metionină", () => {
    expect(t.methionine).toBeLessThan(TARGET.methionine);
    expect(t.methionine).toBeCloseTo(0.277, 3);
  });
});

describe("rețeta cu concentrat", () => {
  it("soluția exactă atinge ambele ținte", () => {
    for (const ca of [0, 4, 8]) {
      const r = concentrateRecipe(30, ca)!;
      const g = cerealBase();
      expect(r.concentrate + r.carbonate + r.cereals).toBeCloseTo(100, 10);
      expect((r.concentrate * 30 + r.cereals * g.cp) / 100).toBeCloseTo(TARGET.protein, 10);
      expect(
        (r.concentrate * ca + r.cereals * g.ca + r.carbonate * CARBONATE_CA) / 100,
      ).toBeCloseTo(TARGET.calcium, 10);
    }
  });

  it("refuză un concentrat mai sărac decât ținta", () => {
    expect(concentrateRecipe(12, 0)).toBeNull();
  });

  it("rețeta rotunjită are 100 kg și nu coboară sub ținte", () => {
    const t = totals(concentrateLines());
    expect(t.kg).toBe(100);
    expect(t.protein).toBeGreaterThanOrEqual(TARGET.protein);
    expect(t.calcium).toBeGreaterThanOrEqual(TARGET.calcium);
  });
});
