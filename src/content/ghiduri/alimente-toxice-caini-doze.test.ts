import { describe, expect, it } from "vitest";
import page, {
  DOSE,
  MACADAMIA_G_KG,
  MG_PER_G,
  ONION_RAW_G_KG,
  XYLITOL_HYPOGLYCEMIA_MG_KG,
  XYLITOL_LIVER_MG_KG,
  barMgPerG,
  grapesOverGuide,
  gramsForDose,
  perBodyWeight,
} from "./alimente-toxice-caini-doze";

describe("dozele de ciocolată", () => {
  it("ciocolată cu lapte, 10 kg, 20 mg/kg: 200 mg ÷ 2,3 mg/g", () => {
    expect(gramsForDose(10, DOSE.mild, MG_PER_G.milk)).toBeCloseTo(86.9565, 3);
  });
  it("cacao pudră, 5 kg, 20 mg/kg: 100 mg ÷ 28,5 mg/g", () => {
    expect(gramsForDose(5, DOSE.mild, MG_PER_G.cocoaPowder)).toBeCloseTo(3.5088, 3);
  });
  it("ciocolată neagră, 40 kg, 60 mg/kg: 2400 mg ÷ 5,6 mg/g", () => {
    expect(gramsForDose(40, DOSE.seizures, MG_PER_G.dark)).toBeCloseTo(428.571, 2);
  });
  it("regula MSD pentru procentul de cacao: 65% → 10,1 mg/g, 70% → 10,85 mg/g", () => {
    expect(barMgPerG(65)).toBeCloseTo(10.075, 6);
    expect(barMgPerG(70)).toBeCloseTo(10.85, 6);
  });
  it("cantitatea crește liniar cu greutatea și cu pragul", () => {
    const base = gramsForDose(10, 20, 2.3);
    expect(gramsForDose(20, 20, 2.3)).toBeCloseTo(2 * base, 9);
    expect(gramsForDose(10, 60, 2.3)).toBeCloseTo(3 * base, 9);
  });
});

describe("pragurile pe kilogram", () => {
  it("xilitol: 0,5 g și 2,5 g la 5 kg", () => {
    expect(perBodyWeight(5, XYLITOL_HYPOGLYCEMIA_MG_KG)).toBe(500);
    expect(perBodyWeight(5, XYLITOL_LIVER_MG_KG)).toBe(2500);
  });
  it("ceapă 15 g/kg și macadamia 2,4 g/kg la 20 kg", () => {
    expect(perBodyWeight(20, ONION_RAW_G_KG[0])).toBe(300);
    expect(perBodyWeight(20, MACADAMIA_G_KG)).toBeCloseTo(48, 9);
  });
});

describe("tabelele paginii", () => {
  const body = page();
  it("primul tabel: ciocolată cu lapte 43 / 86 / 173 / 347 g", () => {
    const row = body.sections[0]!.table!.rows[0]!;
    expect(row.slice(2)).toEqual(["43 g", "86 g", "173 g", "347 g"]);
  });
  it("cantitățile nu depășesc niciodată pragul (rotunjire în jos)", () => {
    for (const [i, dose] of [DOSE.mild, DOSE.cardiac, DOSE.seizures].entries()) {
      const row = body.sections[i]!.table!.rows[4]!; // cacao pudră
      [5, 10, 20, 40].forEach((kg, j) => {
        const grams = Number(row[j + 2]!.replace(" g", ""));
        expect((grams * MG_PER_G.cocoaPowder) / kg).toBeLessThanOrEqual(dose);
      });
    }
  });
  it("textul citează aceleași cifre ca tabelul", () => {
    expect(body.intro).toContain("86 g de ciocolată cu lapte");
    expect(body.intro).toContain("35 g de ciocolată neagră");
    expect(body.intro).toContain("7 g de cacao pudră");
  });
});

describe("struguri", () => {
  it("mai mult de o boabă la 4,5 kg: a 2-a boabă la 5 kg, a 5-a la 20 kg, a 3-a la 9 kg", () => {
    expect(grapesOverGuide(5)).toBe(2);
    expect(grapesOverGuide(20)).toBe(5);
    expect(grapesOverGuide(9)).toBe(3);
  });
});
