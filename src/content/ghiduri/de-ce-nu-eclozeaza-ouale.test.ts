import { describe, expect, it } from "vitest";
import page, { fToC } from "./de-ce-nu-eclozeaza-ouale";

describe("de ce nu eclozează ouăle: conversii și tabele", () => {
  it("transformă temperaturile sursei în grade Celsius", () => {
    expect(fToC(50)).toBe(10);
    expect(fToC(65)).toBeCloseTo(18.33, 2);
    expect(fToC(105)).toBeCloseTo(40.56, 2);
    expect(fToC(90)).toBeCloseTo(32.22, 2);
  });

  it("scrie în pagină valorile calculate", () => {
    const text = JSON.stringify(page());

    expect(text).toContain("10–18 °C");
    expect(text).toContain("40,6 °C");
    expect(text).toContain("32,2 °C");
  });

  it("are în fiecare tabel semne diferite, fiecare cu o cauză și o verificare", () => {
    const tables = page().sections.flatMap((s) => (s.table ? [s.table] : []));
    const signs = tables.flatMap((t) => t.rows.map((r) => r[0]));

    expect(tables).toHaveLength(2);
    expect(new Set(signs).size).toBe(signs.length);
    expect(signs).toHaveLength(14);
    for (const t of tables)
      for (const row of t.rows) for (const cell of row) expect(cell.length).toBeGreaterThan(8);
  });
});
