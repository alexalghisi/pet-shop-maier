import { describe, expect, it } from "vitest";
import {
  eggsPerSack,
  feedCostPerDay,
  feedCostPerEgg,
  feedKg,
  layPercent,
  LEI_PER_KG,
} from "./cat-costa-un-ou-de-casa";

describe("costul de furaj pe ou", () => {
  it("pornește de la 2 lei/kg și 0,24 lei pe zi", () => {
    expect(LEI_PER_KG).toBe(2);
    expect(feedCostPerDay()).toBeCloseTo(0.24, 10);
    expect(feedCostPerDay(150)).toBeCloseTo(0.3, 10);
  });

  it("împarte costul zilnic la procentul de ouat", () => {
    expect(feedCostPerEgg(50)).toBeCloseTo(0.48, 10);
    expect(feedCostPerEgg(70)).toBeCloseTo(0.24 / 0.7, 10);
    expect(feedCostPerEgg(90)).toBeCloseTo(0.24 / 0.9, 10);
    expect(feedCostPerEgg(100)).toBeCloseTo(0.24, 10);
    expect(feedCostPerEgg(0)).toBe(Infinity);
  });

  it("dă același cost pe ou ca socoteala pe un sac întreg", () => {
    for (const pct of [50, 70, 90]) {
      expect(60 / eggsPerSack(pct)).toBeCloseTo(feedCostPerEgg(pct), 10);
    }
    expect(eggsPerSack(70)).toBeCloseTo(175, 10);
    expect(eggsPerSack(100)).toBeCloseTo(250, 10);
  });

  it("calculează furajul pe an și procentul din numărătoare", () => {
    expect(feedKg(365)).toBeCloseTo(43.8, 10);
    expect(feedKg(365) * LEI_PER_KG).toBeCloseTo(87.6, 10);
    expect(layPercent(7, 10)).toBeCloseTo(70, 10);
    expect(layPercent(3, 0)).toBe(0);
  });

  it("crește proporțional cu rația și cu prețul", () => {
    expect(feedCostPerEgg(70, 240)).toBeCloseTo(2 * feedCostPerEgg(70), 10);
    expect(feedCostPerEgg(70, 120, 3)).toBeCloseTo(1.5 * feedCostPerEgg(70), 10);
  });
});
