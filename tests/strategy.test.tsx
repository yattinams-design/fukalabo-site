import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { PATTERN_OPTIONS } from "../src/content";
import { DIAGRAM_STRATEGIES, DIAGRAM_STRATEGY_LIST, getDiagramStrategy } from "../src/diagrams/registry";
import { needsSafetyNote } from "../src/sheetRules";
import { DIAGRAM_PATTERNS } from "../src/types";
import { Diagram } from "../src/components/Diagrams";
import { sample } from "./fixtures";

test("図の種類すべてに Strategy があり、id と文言が一致する", () => {
  assert.equal(DIAGRAM_STRATEGY_LIST.length, DIAGRAM_PATTERNS.length);
  for (const id of DIAGRAM_PATTERNS) {
    const s = DIAGRAM_STRATEGIES[id];
    assert.equal(s.id, id);
    assert.equal(s.label, PATTERN_OPTIONS.find((o) => o.id === id)?.label);
    assert.ok(s.caption.length > 0);
  }
});

test("各 Strategy が SVG を描き、入力はタグにならない", () => {
  const s = sample();
  s.points[0].heading = "<script>x</script>";
  for (const id of DIAGRAM_PATTERNS) {
    const html = renderToStaticMarkup(<Diagram pattern={id} points={s.points} cells={s.cells} />);
    assert.ok(html.startsWith("<svg"), id);
    assert.equal(html.includes("<script>"), false, id);
  }
});

test("ガード図は常に範囲の注記、9マスは入力欄を使う", () => {
  assert.equal(getDiagramStrategy("guard").alwaysNeedsSafetyNote, true);
  assert.equal(getDiagramStrategy("mandala").usesCells, true);
  const s = sample();
  s.pattern = "guard";
  assert.equal(needsSafetyNote(s), true);
  const plain = sample();
  Object.assign(plain, { pattern: "steps", title: "ふつう", audience: "", conclusion: "", metaphor: "", caution: "", credit: "" });
  plain.points = [{ heading: "a", text: "b" }, { heading: "c", text: "d" }, { heading: "e", text: "f" }];
  plain.cells = ["", "", "", "", "", "", "", "", ""];
  assert.equal(needsSafetyNote(plain), false);
});
