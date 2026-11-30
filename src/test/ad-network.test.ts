import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

describe("homepage metadata", () => {
  it("keeps the meta description within the length Google shows", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    const description = source.match(/const DESC =\s*"([^"]+)"/)?.[1] ?? "";
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});

describe("favicon package", () => {
  it.each([
    "favicon.ico",
    "favicon-16x16.png",
    "favicon-32x32.png",
    "apple-touch-icon.png",
    "icon-192.png",
    "icon-512.png",
    "site.webmanifest",
  ])("ships %s", (file) => {
    expect(existsSync(path.join("public", file))).toBe(true);
  });

  it("declares every manifest icon that exists on disk", () => {
    const manifest = JSON.parse(readFileSync("public/site.webmanifest", "utf8"));
    for (const icon of manifest.icons) {
      expect(existsSync(path.join("public", icon.src))).toBe(true);
    }
  });
});
