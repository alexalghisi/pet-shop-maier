import { describe, expect, it } from "vitest";
import {
  AFLATOXIN_B1,
  GUIDANCE,
  gramsIn,
  ratio,
  toMicrograms,
} from "./micotoxine-furaje-porumb-mucegait";

describe("conversii", () => {
  it("mg/kg în micrograme la kg", () => {
    expect(toMicrograms(0.02)).toBe(20);
    expect(toMicrograms(0.01)).toBe(10);
    expect(toMicrograms(0.005)).toBe(5);
  });

  it("0,02 mg/kg înseamnă 2 g la 100 de tone", () => {
    // 100 t = 100 000 kg; 100 000 × 0,02 mg = 2000 mg = 2 g
    expect(gramsIn(0.02, 100)).toBeCloseTo(2, 12);
  });

  it("rapoartele citate în text", () => {
    expect(ratio(AFLATOXIN_B1[0]![1], AFLATOXIN_B1[2]![1])).toBeCloseTo(4, 12);
    expect(ratio(GUIDANCE[2]![2], GUIDANCE[3]![2])).toBeCloseTo(5.556, 3);
  });
});

describe("tabelele citite din acte", () => {
  it("aflatoxina B1: patru rânduri, cel mai strict 0,005", () => {
    expect(AFLATOXIN_B1.map((r) => r[1])).toEqual([0.02, 0.01, 0.005, 0.02]);
  });

  it("rândurile folosite în text sunt cele așteptate", () => {
    expect(GUIDANCE[3]).toEqual(["Deoxinivalenol (DON)", "Furaje combinate pentru porci", 0.9]);
    expect(GUIDANCE[11]![2]).toBe(5);
    expect(GUIDANCE[13]![2]).toBe(20);
  });
});
