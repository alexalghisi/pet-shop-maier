import { describe, expect, it } from "vitest";
import { pickSpots } from "@/lib/ad-spots";

const gaps = Array.from({ length: 20 }, (_, index) => ({ index, top: (index + 1) * 500 }));

describe("pickSpots", () => {
  it("adds the requested number and keeps the distance between all ads", () => {
    const ads = [1000, 10000];
    const spots = pickSpots(gaps, ads, 4, 480);
    expect(spots).toHaveLength(4);
    const all = [...ads, ...spots.map((s) => s.top)].sort((a, b) => a - b);
    all.slice(1).forEach((top, i) => expect(top - (all[i] ?? 0)).toBeGreaterThanOrEqual(480));
  });

  it("adds fewer when the page is too short", () => {
    expect(pickSpots(gaps.slice(0, 2), [700], 4, 480)).toEqual([]);
    expect(pickSpots(gaps.slice(0, 4), [500], 4, 480).length).toBeLessThan(4);
  });

  it("adds nothing without gaps or when none is requested", () => {
    expect(pickSpots([], [100], 3, 480)).toEqual([]);
    expect(pickSpots(gaps, [100], 0, 480)).toEqual([]);
  });
});
