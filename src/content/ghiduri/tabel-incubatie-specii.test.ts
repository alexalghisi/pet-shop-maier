import { describe, expect, it } from "vitest";
import { fToC, incubationRows, relativeHumidity } from "./tabel-incubatie-specii";

describe("tabelul de incubație pe specii", () => {
  it("transformă gradele Fahrenheit în Celsius", () => {
    expect(fToC(32)).toBe(0);
    expect(fToC(212)).toBe(100);
    expect(fToC(100)).toBeCloseTo(37.78, 2);
    expect(fToC(102)).toBeCloseTo(38.89, 2);
    expect(fToC(99)).toBeCloseTo(37.22, 2);
  });

  it("regăsește valorile tipărite în tabelul de conversie al sursei", () => {
    // MSU P1182, tabelul 2: la 100 °F, 87,3 °F umed = 60 %; la 99 °F, 88,0 °F umed = 65 %.
    expect(relativeHumidity(100, 87.3)).toBeCloseTo(60, 10);
    expect(relativeHumidity(100, 85.3)).toBeCloseTo(55, 10);
    expect(relativeHumidity(99, 88)).toBeCloseTo(65, 10);
    expect(relativeHumidity(99, 80.5)).toBeCloseTo(45, 10);
  });

  it("interpolează între două valori vecine și se oprește la marginile tabelului", () => {
    expect(relativeHumidity(100, 86.3)).toBeCloseTo(57.5, 10);
    expect(relativeHumidity(100, 85)).toBeCloseTo(54.25, 10);
    expect(relativeHumidity(100, 87)).toBeCloseTo(59.25, 10);
    expect(relativeHumidity(100, 90)).toBeCloseTo(67.94, 2);
    expect(relativeHumidity(100, 92)).toBeUndefined();
    expect(relativeHumidity(99, 90)).toBeUndefined();
    expect(relativeHumidity(101, 86)).toBeUndefined();
  });

  it("are nouă specii, cu oprirea întoarcerii înaintea primei zile de eclozare", () => {
    const rows = incubationRows();

    expect(rows).toHaveLength(9);
    expect(new Set(rows.map((r) => r.id)).size).toBe(9);
    for (const r of rows) {
      expect(r.days[0]).toBeLessThanOrEqual(r.days[1]);
      expect(r.stopTurning).toBeLessThan(r.days[0]);
      expect(r.ventDay).toBeLessThanOrEqual(r.stopTurning);
      expect(r.wetF[0]).toBeLessThan(r.wetF[1]);
      expect(r.hatchWetF).toBeGreaterThan(r.wetF[1]);
    }
    expect(rows.find((r) => r.id === "gaina")).toMatchObject({ days: [21, 21], stopTurning: 18 });
    expect(rows.find((r) => r.id === "rata-leseasca")).toMatchObject({
      days: [35, 37],
      stopTurning: 31,
    });
  });
});
