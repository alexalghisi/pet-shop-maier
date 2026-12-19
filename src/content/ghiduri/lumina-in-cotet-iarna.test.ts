import { describe, expect, it } from "vitest";
import {
  dateOfDay,
  dayLength,
  daysAtLeast,
  hoursToAdd,
  lampKwh,
  monthlyDayLength,
  yearKwh,
} from "./lumina-in-cotet-iarna";

/**
 * Reference values: monthly means of (sunset − sunrise) for 2027 at 46.7562873° N, 23.3859578° E,
 * computed independently with the astral library (NOAA algorithm) in
 * verify/pet-shop-maier/g1/verify_daylength.py.
 */
const NOAA = [
  9.022, 10.301, 11.905, 13.581, 15.027, 15.782, 15.42, 14.156, 12.551, 10.887, 9.405, 8.61,
];

describe("durata zilei la Gilău", () => {
  it("se potrivește lună de lună cu algoritmul NOAA, la sub 0,1 h", () => {
    const months = monthlyDayLength();
    expect(months).toHaveLength(12);
    months.forEach((h, m) => expect(Math.abs(h - NOAA[m]!)).toBeLessThan(0.1));
  });

  it("dă solstițiile cunoscute pentru 46,76° N", () => {
    expect(dayLength(355)).toBeCloseTo(8.53, 1);
    expect(dayLength(172)).toBeCloseTo(15.85, 1);
  });

  it("are 12 ore la ecuator, cu marja refracției", () => {
    expect(dayLength(80, 0)).toBeGreaterThan(12);
    expect(dayLength(80, 0)).toBeLessThan(12.2);
  });

  it("găsește perioada cu cel puțin 14 ore", () => {
    const span = daysAtLeast(14);
    expect(span).toEqual({ first: 114, last: 232 });
    expect(dateOfDay(114)).toBe("24 aprilie");
    expect(dateOfDay(232)).toBe("20 august");
    expect(dateOfDay(1)).toBe("1 ianuarie");
    expect(dateOfDay(365)).toBe("31 decembrie");
    expect(daysAtLeast(16)).toBeNull();
  });
});

describe("orele de adăugat și consumul", () => {
  it("nu adaugă nimic când ziua e destul de lungă", () => {
    expect(hoursToAdd(15.8, 14)).toBe(0);
    expect(hoursToAdd(8.6, 14)).toBeCloseTo(5.4, 10);
  });

  it("calculează kWh din putere, ore și zile", () => {
    expect(lampKwh(9, 5, 30)).toBeCloseTo(1.35, 10);
    expect(lampKwh(60, 5, 30)).toBeCloseTo(9, 10);
  });

  it("însumează sezonul proporțional cu puterea becului", () => {
    expect(yearKwh(60, 14) / yearKwh(9, 14)).toBeCloseTo(60 / 9, 10);
    expect(yearKwh(9, 16)).toBeGreaterThan(yearKwh(9, 14));
  });
});
