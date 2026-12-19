import { describe, expect, it } from "vitest";
import {
  addDays,
  formatDay,
  isIsoDate,
  schedule,
  speciesDays,
  weekday,
} from "./calculator-incubatie";
import { incubationRows } from "./tabel-incubatie-specii";

describe("calculatorul de incubație", () => {
  it("folosește exact duratele din tabelul pe specii", () => {
    expect(speciesDays()).toEqual(
      incubationRows().map((r) => ({ id: r.id, days: r.days, stopTurning: r.stopTurning })),
    );
  });

  it("adună zile peste sfârșit de lună, de an și peste 29 februarie", () => {
    expect(addDays("2027-03-01", 21)).toBe("2027-03-22");
    expect(addDays("2027-01-25", 21)).toBe("2027-02-15");
    expect(addDays("2026-12-18", 21)).toBe("2027-01-08");
    expect(addDays("2027-02-10", 21)).toBe("2027-03-03"); // 2027 nu este bisect
    expect(addDays("2028-02-10", 21)).toBe("2028-03-02"); // 2028 este bisect
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2027-03-27", 2)).toBe("2027-03-29"); // trecerea la ora de vară nu mută data
    expect(addDays("2027-10-30", 2)).toBe("2027-11-01");
    expect(addDays("2027-05-05", 0)).toBe("2027-05-05");
  });

  it("recunoaște doar date reale", () => {
    expect(isIsoDate("2027-03-01")).toBe(true);
    expect(isIsoDate("2028-02-29")).toBe(true);
    expect(isIsoDate("2027-02-29")).toBe(false);
    expect(isIsoDate("2027-13-01")).toBe(false);
    expect(isIsoDate("")).toBe(false);
    expect(isIsoDate("01.03.2027")).toBe(false);
  });

  it("calculează exemplul din pagină: găină, 1 martie 2027", () => {
    expect(schedule("gaina", "2027-03-01")).toEqual({
      firstCandling: ["2027-03-05", "2027-03-08"],
      secondCandling: ["2027-03-15", "2027-03-17"],
      lastTurning: "2027-03-19",
      hatch: ["2027-03-22", "2027-03-22"],
    });
    expect(formatDay("2027-03-01")).toBe("luni, 1 martie 2027");
    expect(formatDay("2027-03-22")).toBe("luni, 22 martie 2027");
    expect(formatDay("2027-03-19")).toBe("vineri, 19 martie 2027");
  });

  it("dă un interval la speciile cu interval și un singur miraj în afara găinii", () => {
    expect(schedule("gasca", "2027-03-01")).toEqual({
      firstCandling: ["2027-03-08", "2027-03-11"],
      secondCandling: undefined,
      lastTurning: "2027-03-26",
      hatch: ["2027-03-29", "2027-04-04"],
    });
    expect(schedule("rata-leseasca", "2027-03-01")?.hatch).toEqual(["2027-04-05", "2027-04-07"]);
    expect(schedule("prepelita", "2027-03-01")?.hatch).toEqual(["2027-03-18", "2027-03-18"]);
    expect(schedule("prepelita", "2027-03-01")?.lastTurning).toBe("2027-03-16");
  });

  it("păstrează ziua săptămânii la 21 și 28 de zile", () => {
    for (const start of ["2027-03-01", "2027-06-17", "2028-02-20", "2026-12-18"]) {
      expect(weekday(schedule("gaina", start)!.hatch[0])).toBe(weekday(start));
      expect(weekday(schedule("rata", start)!.hatch[0])).toBe(weekday(start));
    }
    expect(weekday("2027-03-01")).toBe(1); // luni
  });

  it("pune întoarcerea înaintea eclozării și mirajul înaintea opririi întoarcerii", () => {
    for (const s of speciesDays()) {
      const plan = schedule(s.id, "2027-04-10")!;
      expect(plan.firstCandling[1] < plan.lastTurning).toBe(true);
      expect(plan.lastTurning < plan.hatch[0]).toBe(true);
      expect(plan.hatch[0] <= plan.hatch[1]).toBe(true);
    }
  });

  it("nu calculează nimic fără specie cunoscută sau fără dată validă", () => {
    expect(schedule("strut", "2027-03-01")).toBeUndefined();
    expect(schedule("gaina", "")).toBeUndefined();
    expect(schedule("gaina", "2027-02-30")).toBeUndefined();
  });
});
