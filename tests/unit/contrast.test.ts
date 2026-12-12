import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(path.join(__dirname, "../../app/globals.css"), "utf8");
function block(selector: string) {
  const i = css.indexOf(selector);
  return css.slice(i, css.indexOf("}", i));
}
function token(b: string, name: string) {
  const m = b.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m?.[1]) throw new Error(`missing ${name}`);
  return m[1];
}
function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x! + 0.05) / (y! + 0.05); };

describe("WCAG AA contrast of theme tokens", () => {
  for (const [name, sel] of [["light", ':root[data-theme="light"] {'], ["dark", ':root[data-theme="dark"] {']] as const) {
    const b = name === "light" ? block(":root,\n:root[data-theme=\"light\"]") : block(sel);
    it(`${name}: text, muted text and accent meet 4.5:1 on background and panels`, () => {
      for (const surface of ["bg", "panel", "panel-2"]) {
        expect(ratio(token(b, "text"), token(b, surface))).toBeGreaterThanOrEqual(4.5);
        expect(ratio(token(b, "text-muted"), token(b, surface))).toBeGreaterThanOrEqual(4.5);
        expect(ratio(token(b, "accent-text"), token(b, surface))).toBeGreaterThanOrEqual(4.5);
      }
      expect(ratio(token(b, "accent-ink"), token(b, "accent"))).toBeGreaterThanOrEqual(4.5);
    });
  }
  it("keeps the original brand palette values", () => {
    const l = block(":root,\n:root[data-theme=\"light\"]");
    expect(token(l, "brand-1")).toBe("#6ba4f8");
    expect(token(l, "brand-2")).toBe("#2b44e8");
    expect(token(l, "accent")).toBe("#0071e3");
    const d = block(':root[data-theme="dark"] {');
    expect(token(d, "brand-1")).toBe("#7db2ff");
    expect(token(d, "accent")).toBe("#66a0ff");
  });
});
