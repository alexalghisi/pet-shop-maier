import { describe, expect, it } from "vitest";
import page, { addDays, formatDay, gestations, isIsoDate, plan } from "./calendar-gestatie-animale";

describe("adunarea zilelor", () => {
  it("trece corect peste luni și ani", () => {
    expect(addDays("2026-12-18", 31)).toBe("2027-01-18");
    expect(addDays("2027-01-01", 31)).toBe("2027-02-01");
    expect(addDays("2027-01-01", 114)).toBe("2027-04-25");
    expect(addDays("2027-01-01", 279)).toBe("2027-10-07");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
  it("ține cont de anii bisecți", () => {
    expect(addDays("2028-02-01", 31)).toBe("2028-03-03"); // 2028 are 29 februarie
    expect(addDays("2027-02-01", 31)).toBe("2027-03-04");
    expect(addDays("2027-06-01", 279)).toBe("2028-03-06");
    expect(addDays("2026-06-01", 279)).toBe("2027-03-07");
  });
  it("diferența dintre dată și rezultat este exact numărul de zile", () => {
    for (const start of ["2026-12-18", "2027-08-30", "2028-02-29"]) {
      for (const n of [0, 31, 114, 147, 150, 279, 300]) {
        const ms = Date.parse(`${addDays(start, n)}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
        expect(ms / 86_400_000).toBe(n);
      }
    }
  });
  it("respinge datele imposibile", () => {
    expect(isIsoDate("2027-02-29")).toBe(false);
    expect(isIsoDate("2028-02-29")).toBe(true);
    expect(isIsoDate("")).toBe(false);
    expect(plan("iepure", "2027-13-01")).toBeUndefined();
  });
});

describe("duratele citite din surse", () => {
  const g = Object.fromEntries(gestations().map((x) => [x.id, x]));
  it("zilele și intervalele", () => {
    expect([g["iepure"]!.days, g["iepure"]!.range]).toEqual([31, [30, 32]]);
    expect([g["scroafa"]!.days, g["scroafa"]!.range]).toEqual([114, [114, 117]]);
    expect([g["capra"]!.days, g["capra"]!.range]).toEqual([150, [150, 150]]);
    expect([g["oaie"]!.days, g["oaie"]!.range]).toEqual([147, [147, 150]]);
    expect([g["vaca"]!.days, g["vaca"]!.range]).toEqual([279, [260, 300]]);
  });
  it("data probabilă este în interiorul intervalului și pașii sunt înaintea fătării", () => {
    for (const x of gestations()) {
      expect(x.days).toBeGreaterThanOrEqual(x.range[0]);
      expect(x.days).toBeLessThanOrEqual(x.range[1]);
      for (const s of x.steps) {
        expect(Number.isInteger(s.days[0]) && Number.isInteger(s.days[1])).toBe(true);
        expect(s.days[0]).toBeLessThanOrEqual(s.days[1]);
        expect(s.days[1]).toBeLessThanOrEqual(x.days);
      }
    }
  });
  it("pașii calculați din săptămâni: înțărcare 223–237, vaccinare 108–122, ultima treime din ziua 98", () => {
    expect(g["vaca"]!.steps[0]!.days).toEqual([223, 237]);
    expect(g["capra"]!.steps.find((s) => s.id === "vaccinare")!.days).toEqual([108, 122]);
    expect(g["oaie"]!.steps.find((s) => s.id === "furajare")!.days).toEqual([98, 147]);
  });
});

describe("planul", () => {
  it("iepuroaică montată la 1 ianuarie 2027", () => {
    expect(plan("iepure", "2027-01-01")).toEqual({
      due: "2027-02-01",
      earliest: "2027-01-31",
      latest: "2027-02-02",
      steps: [
        { id: "palpare", from: "2027-01-11", to: "2027-01-15" },
        { id: "cuibar", from: "2027-01-28", to: "2027-01-29" },
      ],
    });
  });
  it("vacă montată la 1 ianuarie 2027", () => {
    const p = plan("vaca", "2027-01-01")!;
    expect([p.due, p.earliest, p.latest]).toEqual(["2027-10-07", "2027-09-18", "2027-10-28"]);
    expect(p.steps[0]).toEqual({ id: "intarcare", from: "2027-08-12", to: "2027-08-26" });
  });
  it("formatul datei", () => {
    expect(formatDay("2027-02-01")).toBe("1 februarie 2027");
    expect(formatDay("2027-10-07")).toBe("7 octombrie 2027");
  });
});

describe("pagina", () => {
  const body = page();
  it("tabelul-exemplu este calculat", () => {
    expect(body.sections[1]!.table!.rows).toEqual([
      ["Iepuroaică", "1 februarie 2027", "31 ianuarie 2027 – 2 februarie 2027"],
      ["Scroafă", "25 aprilie 2027", "25 aprilie 2027 – 28 aprilie 2027"],
      ["Capră", "31 mai 2027", "–"],
      ["Oaie", "28 mai 2027", "28 mai 2027 – 31 mai 2027"],
      ["Vacă", "7 octombrie 2027", "18 septembrie 2027 – 28 octombrie 2027"],
    ]);
  });
  it("introducerea citează datele calculate", () => {
    expect(body.intro).toContain("1 februarie 2027");
    expect(body.intro).toContain("25 aprilie 2027");
  });
});
