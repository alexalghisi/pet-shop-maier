import { describe, expect, it } from "vitest";
import {
  AGE_50PCT_DAYS,
  DAY_DECEMBER_H,
  DAY_JUNE_H,
  feedPerHen,
  G_PER_DAY,
  LIGHT_TARGET_H,
  PROTEIN_PCT_AT_120G,
  proteinG,
  WATER_PER_FEED,
  waterMl,
  weeks,
} from "./de-ce-nu-oua-gainile";
import { dateOfDay, daysAtLeast, monthlyDayLength, TARGET_LOW } from "./lumina-in-cotet-iarna";

describe("cifrele de lumină sunt cele din ghidul despre lumina în coteț", () => {
  it("iunie și decembrie, rotunjite la o zecimală", () => {
    const months = monthlyDayLength();
    expect(Number(months[5]!.toFixed(1))).toBe(DAY_JUNE_H);
    expect(Number(months[11]!.toFixed(1))).toBe(DAY_DECEMBER_H);
    expect(LIGHT_TARGET_H).toBe(TARGET_LOW);
  });

  it("ziua coboară sub 14 ore după 20 august", () => {
    expect(dateOfDay(daysAtLeast(LIGHT_TARGET_H)!.last)).toBe("20 august");
  });
});

describe("calculele din lista de verificare", () => {
  it("140–145 de zile înseamnă 20–21 de săptămâni", () => {
    expect(weeks(AGE_50PCT_DAYS[0])).toBe(20);
    expect(Math.round(weeks(AGE_50PCT_DAYS[1]))).toBe(21);
  });

  it("apa la 120 g de furaj: 180–420 ml", () => {
    expect(waterMl(G_PER_DAY, WATER_PER_FEED[0])).toBeCloseTo(180, 10);
    expect(waterMl(G_PER_DAY, WATER_PER_FEED[1])).toBeCloseTo(420, 10);
  });

  it("proteina: 15% din 120 g sunt 18 g", () => {
    expect(proteinG(G_PER_DAY, PROTEIN_PCT_AT_120G)).toBeCloseTo(18, 10);
  });

  it("consumul pe găină din furajul plecat într-o săptămână", () => {
    expect(feedPerHen(8.4, 10, 7)).toBeCloseTo(120, 10);
  });
});
