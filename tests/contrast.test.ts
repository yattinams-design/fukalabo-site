import { test } from "node:test";
import assert from "node:assert/strict";
import css from "../src/styles.css?raw";
import sheetCss from "../src/sheet.css?raw";

function v(name: string): string {
  const m = css.match(new RegExp("--" + name + ":\\s*(#[0-9a-fA-F]{6})"));
  if (!m) throw new Error(name);
  return m[1];
}
function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

test("補足文字・ピル・ボタン文字が WCAG AA（4.5:1）以上", () => {
  const pairs: [string, string, string][] = [
    ["muted/paper", v("muted"), v("paper")],
    ["muted/paper-2", v("muted"), v("paper-2")],
    ["muted/card", v("muted"), v("card")],
    ["muted/white", v("muted"), "#ffffff"],
    ["white/gold", "#ffffff", v("gold")],
    ["white/accent", "#ffffff", v("accent")],
    ["white/pine", "#ffffff", v("pine")],
    ["ink-soft/paper", v("ink-soft"), v("paper")],
    ["accent/paper", v("accent"), v("paper")],
  ];
  for (const [name, fg, bg] of pairs) {
    const r = ratio(fg, bg);
    console.log(name, r.toFixed(2));
    assert.ok(r >= 4.5, name + ": " + r.toFixed(2));
  }
});

test("旧い補足文字色が残っていない", () => {
  assert.equal(css.includes("#66788a"), false);
  assert.equal(sheetCss.includes("#66788a"), false);
});

test("主要操作に 48px 以上の高さ指定", () => {
  assert.ok(/--tap:\s*48px/.test(css));
  for (const sel of [".btn {", ".site-nav a {", ".menu-button {", ".footer-links a {", ".faq summary {", ".preset-list button, .pane-switch button {"]) {
    const idx = css.lastIndexOf("\n" + sel);
    assert.ok(idx >= 0, sel);
    assert.ok(css.slice(idx, idx + 300).includes("min-height: var(--tap)"), sel);
  }
});
