import { describe, expect, it } from "vitest";
import page, {
  DRY_EXAMPLE,
  WET_EXAMPLE,
  dryMatter,
  energySteps,
  kcalPerKg,
  nfe,
  onDryMatter,
  per1000kcal,
} from "./calorii-carbohidrati-hrana-uscata";

describe("extractivele neazotate", () => {
  it("eticheta uscată ipotetică: 100 − 55,5 = 44,5", () => {
    expect(nfe(DRY_EXAMPLE)).toBeCloseTo(44.5, 10);
  });
  it("eticheta umedă ipotetică: 100 − 98 = 2", () => {
    expect(nfe(WET_EXAMPLE)).toBeCloseTo(2, 10);
  });
  it("un punct de umiditate în plus scade un punct de carbohidrați", () => {
    expect(nfe({ ...DRY_EXAMPLE, moisture: 14 })).toBeCloseTo(40.5, 10);
    expect(nfe({ ...DRY_EXAMPLE, moisture: 8 })).toBeCloseTo(46.5, 10);
  });
});

describe("substanța uscată", () => {
  it("9% proteină la 80% apă = 45% pe substanța uscată", () => {
    expect(dryMatter(WET_EXAMPLE)).toBe(20);
    expect(onDryMatter(WET_EXAMPLE.protein, WET_EXAMPLE)).toBeCloseTo(45, 10);
  });
  it("24% proteină la 10% apă = 26,67% pe substanța uscată", () => {
    expect(onDryMatter(24, DRY_EXAMPLE)).toBeCloseTo(26.6667, 3);
  });
  it("componentele pe substanța uscată însumează 100", () => {
    for (const l of [DRY_EXAMPLE, WET_EXAMPLE]) {
      const sum = [l.protein, l.fat, l.fibre, l.ash, nfe(l)]
        .map((v) => onDryMatter(v, l))
        .reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(100, 9);
    }
  });
});

describe("energia metabolizabilă, ecuația FEDIAF în patru pași", () => {
  it("câine, eticheta uscată: pașii calculați de mână", () => {
    const s = energySteps(DRY_EXAMPLE, "dog");
    expect(s.ge).toBeCloseTo(5.7 * 24 + 9.4 * 12 + 4.1 * 47, 10); // 442,3
    expect(s.ge).toBeCloseTo(442.3, 10);
    expect(s.fibreDm).toBeCloseTo(2.7778, 3);
    expect(s.digestibility).toBeCloseTo(87.2278, 3);
    expect(s.de).toBeCloseTo(385.808, 2);
    expect(s.me).toBeCloseTo(360.85, 1);
    expect(Math.round(kcalPerKg(DRY_EXAMPLE))).toBe(3608);
  });
  it("pisică, aceeași etichetă", () => {
    const s = energySteps(DRY_EXAMPLE, "cat");
    expect(s.digestibility).toBeCloseTo(87.9 - 0.88 * (2.5 / 0.9), 10);
    expect(s.me).toBeCloseTo((442.3 * (87.9 - 0.88 * (2.5 / 0.9))) / 100 - 0.77 * 24, 9);
  });
  it("câine, eticheta umedă", () => {
    const s = energySteps(WET_EXAMPLE, "dog");
    expect(s.ge).toBeCloseTo(117.95, 10);
    expect(s.digestibility).toBeCloseTo(87.625, 10);
    expect(s.me).toBeCloseTo(93.99, 2);
  });
  it("mai multă fibră scade energia, mai multă grăsime o crește", () => {
    const base = energySteps(DRY_EXAMPLE).me;
    // one point moved from NFE to fibre / to fat
    expect(energySteps({ ...DRY_EXAMPLE, fibre: 3.5 }).me).toBeLessThan(base);
    expect(energySteps({ ...DRY_EXAMPLE, fat: 13 }).me).toBeGreaterThan(base);
  });
  it("grame la 1000 kcal", () => {
    expect(per1000kcal(24, DRY_EXAMPLE)).toBeCloseTo((24 / energySteps(DRY_EXAMPLE).me) * 1000, 10);
    expect(Math.round(per1000kcal(24, DRY_EXAMPLE))).toBe(67);
    expect(Math.round(per1000kcal(9, WET_EXAMPLE))).toBe(96);
  });
});

describe("pagina", () => {
  const body = page();
  it("introducerea citează cifrele calculate", () => {
    expect(body.intro).toContain("44,5% carbohidrați");
    expect(body.intro).toContain("361 kcal la 100 g");
  });
  it("tabelul are valorile calculate", () => {
    const rows = body.sections.find((x) => x.table)!.table!.rows;
    expect(rows.find((r) => r[0] === "Proteină pe substanța uscată")).toEqual([
      "Proteină pe substanța uscată",
      "26,7%",
      "45,0%",
    ]);
    expect(rows.find((r) => r[0] === "Energie metabolizabilă la kg ca atare")).toEqual([
      "Energie metabolizabilă la kg ca atare",
      "3608 kcal",
      "940 kcal",
    ]);
  });
});
