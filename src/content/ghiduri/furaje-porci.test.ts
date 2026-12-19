import { describe, expect, it } from "vitest";
import {
  INGREDIENTS,
  PHASES,
  fatteningTotal,
  lysineAsFed,
  phaseFeed,
  proteinAsFed,
  sacksFor,
  soyShareFor,
} from "./furaje-porci";

describe("furaje pentru porci: calcule", () => {
  it("proteina și lizina din materii prime, la furajul ca atare", () => {
    expect(proteinAsFed(INGREDIENTS.maize)).toBeCloseTo(8.11, 2);
    expect(lysineAsFed(INGREDIENTS.maize)).toBeCloseTo(0.2515, 3);
    expect(lysineAsFed(INGREDIENTS.bran)).toBeCloseTo(0.602, 3);
    expect(lysineAsFed(INGREDIENTS.soy)).toBeCloseTo(3.012, 3);
  });

  it("ponderea de șrot dă exact lizina cerută în amestecul porumb + șrot", () => {
    for (const p of PHASES) {
      const s = soyShareFor(p.lys);
      const mix = s * lysineAsFed(INGREDIENTS.soy) + (1 - s) * lysineAsFed(INGREDIENTS.maize);
      expect(mix).toBeCloseTo(p.lys, 10);
    }
    expect(soyShareFor(1.12)).toBeCloseTo(0.3147, 3);
    expect(soyShareFor(0.71)).toBeCloseTo(0.1661, 3);
  });

  it("zile și furaj pe o fază și pe toată îngrășarea", () => {
    const p = phaseFeed({ from: 25, to: 50, intake: 1582, gain: 758 });
    expect(p.days).toBeCloseTo(32.98, 2);
    expect(p.kg).toBeCloseTo(52.18, 2);

    const total = fatteningTotal(25);
    expect(total.days).toBeCloseTo(128.39, 1);
    expect(total.kg).toBeCloseTo(304.36, 1);
    expect(total.kg / total.days).toBeCloseTo(2.37, 2);
  });

  it("sacii la constanta calculatorului", () => {
    expect(sacksFor(30)).toEqual({ kg: 75, sacks: 2.5, lei: 150 });
    expect(sacksFor(120)).toEqual({ kg: 300, sacks: 10, lei: 600 });
  });
});
