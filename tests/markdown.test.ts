import { test } from "node:test";
import assert from "node:assert/strict";
import { escapeMarkdown, sheetToMarkdown } from "../src/export/markdown";
import { escapeHtml, sheetHtmlDocument } from "../src/export/html";
import { sample } from "./fixtures";

test("リンク・画像・生 HTML を作らせない", () => {
  const out = escapeMarkdown("[押して](javascript:alert(1)) ![x](https://e.invalid/a.png) <img src=x onerror=alert(1)>");
  assert.equal(out.includes("]("), false);
  assert.equal(out.includes("<"), false);
  assert.ok(out.includes("&lt;img"));
});

test("改行で見出し・箇条書き・区切り線を作らせない", () => {
  const s = sample();
  s.conclusion = "ふつう\n# 偽の見出し\n- 偽の箇条\n---";
  s.title = "題\n## 二";
  const lines = sheetToMarkdown(s).split("\n");
  assert.equal(lines.filter((l) => l.startsWith("#")).some((l) => l.includes("偽の見出し")), false);
  assert.equal(lines.some((l) => l.startsWith("- ")), false);
  assert.equal(lines.filter((l) => l === "---").length, 1);
  assert.equal(lines.filter((l) => l.startsWith("# ")).length, 1);
});

test("強調・コード記号を打ち消す", () => {
  assert.equal(escapeMarkdown("**太** _斜_"), "\\*\\*太\\*\\* \\_斜\\_");
});

test("9マスの表は | を打ち消し、行数・列数が崩れない", () => {
  const s = sample();
  s.pattern = "mandala";
  s.cells = ["a|b", "", "c\nd", "e", "f", "g", "h", "i", "j"];
  const rows = sheetToMarkdown(s).split("\n").filter((l) => l.startsWith("| "));
  assert.equal(rows.length, 4);
  for (const row of rows) assert.equal(row.replace(/\\\|/g, "").split("|").length, 5);
});

test("日本語の通常文はそのまま", () => {
  assert.equal(escapeMarkdown("サーバーとデータベースとは？"), "サーバーとデータベースとは？");
});

test("書き出し HTML はタイトルを文字参照にし、スクリプト禁止の CSP を持つ", () => {
  const doc = sheetHtmlDocument("<article></article>", "</title><script>alert(1)</script>", "");
  assert.equal(doc.includes("<script>"), false);
  assert.ok(doc.includes(escapeHtml("</title>")));
  assert.ok(doc.includes("default-src 'none'"));
});
