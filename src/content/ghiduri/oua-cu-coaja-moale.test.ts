import { describe, expect, it } from "vitest";
import {
  calciumIntake,
  coverage,
  LOHMANN_CA_G,
  MSD_CA_PCT_AT_100G,
  requiredPct,
  shortfall,
} from "./oua-cu-coaja-moale";

describe("bilanțul de calciu", () => {
  it("calculează aportul din grame și procent", () => {
    expect(calciumIntake(120, 3.5)).toBeCloseTo(4.2, 10);
    expect(calciumIntake(120, 1)).toBeCloseTo(1.2, 10);
    expect(calciumIntake(100, 3.5)).toBeCloseTo(3.5, 10);
    expect(calciumIntake(60, 3.5)).toBeCloseTo(2.1, 10);
  });

  it("regăsește valorile tipărite în tabelele 10–12 ale ghidului Lohmann", () => {
    // Calcium % at 105, 110, 115 and 120 g of feed per day, as printed in the guide.
    const printed = [
      [3.9, 3.73, 3.57, 3.42],
      [4.19, 4.0, 3.83, 3.67],
      [4.29, 4.09, 3.91, 3.75],
    ];
    LOHMANN_CA_G.forEach((need, phase) => {
      [105, 110, 115, 120].forEach((g, i) => {
        expect(Math.abs(requiredPct(need, g) - printed[phase]![i]!)).toBeLessThan(0.006);
      });
    });
  });

  it("regăsește necesarul în grame din tabelul MSD (120 g: 2,75% și 3,33%)", () => {
    const white = calciumIntake(100, MSD_CA_PCT_AT_100G.white);
    const brown = calciumIntake(100, MSD_CA_PCT_AT_100G.brown);
    expect(white).toBeCloseTo(3.3, 10);
    expect(brown).toBeCloseTo(4, 10);
    expect(requiredPct(white, 120)).toBeCloseTo(2.75, 2);
    expect(requiredPct(brown, 120)).toBeCloseTo(3.33, 2);
    expect(requiredPct(brown, 80)).toBeCloseTo(5.0, 2);
  });

  it("dă acoperirea și lipsa față de necesar", () => {
    expect(coverage(2.1, 4.1)).toBeCloseTo(51.22, 2);
    expect(shortfall(2.4, 4.1)).toBeCloseTo(1.7, 10);
    expect(shortfall(4.8, 4.1)).toBe(0);
  });
});
