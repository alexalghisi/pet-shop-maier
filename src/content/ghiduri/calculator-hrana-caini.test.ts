import { describe, expect, it } from "vitest";
import page, {
  LEVELS,
  SITE_K,
  SITE_KCAL_PER_KG,
  costPerDay,
  dailyKcal,
  daysPerSack,
  gramsPerDay,
} from "./calculator-hrana-caini";

describe("energia zilnică", () => {
  it("16 kg are greutatea metabolică exact 8", () => {
    expect(dailyKcal(16, 110)).toBeCloseTo(880, 9);
    expect(dailyKcal(16, 95)).toBeCloseTo(760, 9);
  });
  it("20 kg la 110: 1040 kcal", () => {
    expect(dailyKcal(20, 110)).toBeCloseTo(1040.31, 1);
  });
  it("dublarea greutății înmulțește energia cu 2^0,75", () => {
    expect(dailyKcal(40, 110) / dailyKcal(20, 110)).toBeCloseTo(Math.pow(2, 0.75), 12);
  });
});

describe("gramele pe zi", () => {
  it("se potrivesc cu formula calculatorului de furaje (130 × kg^0,75 ÷ 3,6)", () => {
    for (const kg of [5, 10, 20, 35, 60]) {
      expect(gramsPerDay(kg, SITE_K, SITE_KCAL_PER_KG)).toBeCloseTo(
        (130 * Math.pow(kg, 0.75)) / 3.6,
        9,
      );
    }
  });
  it("20 kg, 110, 3600 kcal/kg: 289 g", () => {
    expect(Math.round(gramsPerDay(20, 110, 3600))).toBe(289);
  });
  it("hrana mai densă se dă în porție mai mică, invers proporțional", () => {
    expect(gramsPerDay(20, 110, 4000) / gramsPerDay(20, 110, 3600)).toBeCloseTo(0.9, 12);
  });
});

describe("sacul", () => {
  it("20 kg la 289 g pe zi: 69 de zile întregi", () => {
    expect(daysPerSack(gramsPerDay(20, 110, 3600))).toBe(69);
  });
  it("costul pe zi: 250 g dintr-un sac de 20 kg la 200 lei = 2,50 lei", () => {
    expect(costPerDay(250, 200, 20)).toBeCloseTo(2.5, 12);
  });
  it("zile × porție nu depășește sacul", () => {
    for (const g of [57, 172, 289, 613]) {
      expect(daysPerSack(g) * g).toBeLessThanOrEqual(20000);
      expect((daysPerSack(g) + 1) * g).toBeGreaterThan(20000);
    }
  });
});

describe("pagina", () => {
  const body = page();
  it("coeficienții sunt cei citiți din FEDIAF", () => {
    expect(LEVELS.map((l) => l.k)).toEqual([90, 95, 110, 125, 130, 150]);
  });
  it("tabelul: rândul de 20 kg", () => {
    const row = body.sections
      .find((x) => x.h === "Tabel pentru 5–60 kg")!
      .table!.rows.find((r) => r[0] === "20 kg")!;
    expect(row).toEqual(["20 kg", "898", "250 g", "1040", "290 g", "1229", "340 g"]);
  });
  it("introducerea citează cifrele calculate", () => {
    expect(body.intro).toContain("1040 kcal");
    expect(body.intro).toContain("289 g");
  });
});
