import { describe, expect, it } from "vitest";
import page, {
  COBB_RANGE,
  LAST_DAY,
  TARGET_PERCENT,
  lossPercent,
  neededDailyLoss,
  projectedLossPercent,
  targetWeight,
} from "./umiditate-incubator-pierdere-greutate";

describe("pierderea de greutate a ouălor în incubator", () => {
  it("ține ținta în intervalul dat de a doua sursă", () => {
    expect(TARGET_PERCENT).toBe(12);
    expect(LAST_DAY).toBe(18);
    expect(TARGET_PERCENT).toBeGreaterThanOrEqual(COBB_RANGE[0]);
    expect(TARGET_PERCENT).toBeLessThanOrEqual(COBB_RANGE[1]);
  });

  it("calculează oul de 60 g: 7,2 g pierduți, 52,8 g în ziua 18, 0,4 g pe zi", () => {
    expect(targetWeight(60, 0)).toBe(60);
    expect(targetWeight(60, 18)).toBeCloseTo(52.8, 10);
    expect(60 - targetWeight(60, 18)).toBeCloseTo(7.2, 10);
    expect((60 - targetWeight(60, 18)) / 18).toBeCloseTo(0.4, 10);
    expect(targetWeight(60, 9)).toBeCloseTo(56.4, 10);
    expect(targetWeight(60, 7)).toBeCloseTo(57.2, 10);
  });

  it("calculează tava de 30 de ouă: 216 g până în ziua 18, 12 g pe zi", () => {
    expect(targetWeight(1800, 18)).toBeCloseTo(1584, 10);
    expect((1800 - targetWeight(1800, 18)) / 18).toBeCloseTo(12, 10);
    expect(targetWeight(1800, 7)).toBeCloseTo(1716, 10);
    // Tava este suma ouălor: aceeași formulă, la scară.
    expect(targetWeight(1800, 10)).toBeCloseTo(30 * targetWeight(60, 10), 10);
  });

  it("exprimă pierderea ca procent din greutatea de la pornire", () => {
    expect(lossPercent(60, 52.8)).toBeCloseTo(12, 10);
    expect(lossPercent(1800, 1745)).toBeCloseTo(3.0556, 3);
    expect(lossPercent(60, 60)).toBe(0);
    for (const day of [1, 4, 7, 10, 14, 18]) {
      expect(lossPercent(60, targetWeight(60, day))).toBeCloseTo((12 * day) / 18, 10);
    }
  });

  it("prelungește ritmul măsurat până în ziua 18", () => {
    expect(projectedLossPercent(1800, 1745, 7)).toBeCloseTo(7.857, 3);
    expect(projectedLossPercent(1800, 1745, 7)).toBeLessThan(COBB_RANGE[0]);
    // Pe linia-țintă, proiecția este chiar ținta.
    expect(projectedLossPercent(60, targetWeight(60, 7), 7)).toBeCloseTo(12, 10);
    expect(projectedLossPercent(60, 52.8, 18)).toBeCloseTo(12, 10);
  });

  it("află câte grame pe zi mai trebuie pierdute", () => {
    expect(neededDailyLoss(1800, 1745, 7)).toBeCloseTo(161 / 11, 10);
    expect(neededDailyLoss(1800, 1745, 7)).toBeCloseTo(14.636, 3);
    // Pe linia-țintă, ritmul rămâne cel planificat.
    expect(neededDailyLoss(1800, targetWeight(1800, 7), 7)).toBeCloseTo(12, 10);
    expect(neededDailyLoss(60, targetWeight(60, 10), 10)).toBeCloseTo(0.4, 10);
  });

  it("scrie în pagină cifrele calculate", () => {
    const body = page();
    const text = JSON.stringify(body);

    expect(body.intro).toContain("52,8 g");
    expect(text).toContain("7,2 g");
    expect(text).toContain("0,4 g");
    expect(text).toContain("1716 g");
    expect(text).toContain("1584 g");
    expect(text).toContain("3,1 %");
    expect(text).toContain("4,7 %");
    expect(text).toContain("7,9 %");
    expect(text).toContain("14,6 g pe zi");
    expect(text).toContain("216 g");
    const table = body.sections[1]!.table!;
    expect(table.rows[0]).toEqual(["0", "60,0 g", "1800 g", "0,0 %"]);
    expect(table.rows.at(-1)).toEqual(["18", "52,8 g", "1584 g", "12,0 %"]);
  });
});
