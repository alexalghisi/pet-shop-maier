import { describe, expect, it } from "vitest";
import page, { fDeltaToC, fToC } from "./incubatie-oua-gaina";

describe("incubația ouălor de găină: conversii", () => {
  it("transformă temperaturile sursei în grade Celsius", () => {
    expect(fToC(100)).toBeCloseTo(37.78, 2);
    expect(fToC(102)).toBeCloseTo(38.89, 2);
    expect(fToC(105)).toBeCloseTo(40.56, 2);
    expect(fToC(90)).toBeCloseTo(32.22, 2);
    expect(fToC(75)).toBeCloseTo(23.89, 2);
    expect(fToC(85)).toBeCloseTo(29.44, 2);
    expect(fToC(87)).toBeCloseTo(30.56, 2);
    expect(fToC(89)).toBeCloseTo(31.67, 2);
    // MSD dă chiar perechile 98 °F = 36,7 °C și 101 °F = 38,3 °C.
    expect(fToC(98)).toBeCloseTo(36.7, 1);
    expect(fToC(101)).toBeCloseTo(38.3, 1);
  });

  it("transformă o diferență de grade fără decalajul de 32", () => {
    expect(fDeltaToC(1)).toBeCloseTo(0.556, 3);
    expect(fDeltaToC(9)).toBe(5);
    expect(fToC(102) - fToC(100)).toBeCloseTo(fDeltaToC(2), 10);
  });

  it("scrie în pagină valorile calculate", () => {
    const body = page();
    const text = JSON.stringify(body);

    expect(body.intro).toContain("37,8 °C");
    expect(body.intro).toContain("38,9 °C");
    expect(text).toContain("40,6 °C");
    expect(text).toContain("32,2 °C");
    expect(text).toContain("23,9 °C");
    expect(text).toContain("29,4–30,6 °C");
    expect(text).toContain("31,7–32,2 °C");
    expect(text).toContain("aproximativ 0,6 °C");
  });
});
