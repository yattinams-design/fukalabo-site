import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { Diary } from "../src/pages/Diary";
import { DIARY_ENTRIES, DIARY_TITLE } from "../src/diary";
import { parseHash } from "../src/App";
import { NAV } from "../src/content";

const decode = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("開発室日誌：コーナー名・各回の題・本文・学びがすべて描かれる", () => {
  const html = renderToStaticMarkup(<Diary />);
  const text = decode(html);
  assert.ok(text.includes(DIARY_TITLE));
  assert.equal(DIARY_ENTRIES.length, 4);
  assert.deepEqual(DIARY_ENTRIES.map((e) => e.id), ["diary-1", "diary-2", "diary-3", "diary-4"]);
  for (const entry of DIARY_ENTRIES) {
    assert.ok(text.includes(entry.title), entry.id);
    for (const line of entry.lines) {
      assert.ok(text.includes(line.speaker));
      assert.ok(text.includes(line.text), line.text.slice(0, 12));
    }
    assert.ok(text.includes(entry.lesson));
  }
});

test("開発室日誌：#/diary と #/diary/diary-2 の経路", () => {
  assert.deepEqual(parseHash("#/diary"), { page: "diary", scrollTo: undefined });
  assert.deepEqual(parseHash("#/diary/diary-2"), { page: "diary", scrollTo: "diary-2" });
});

test("開発室日誌：ナビゲーションから辿れる", () => {
  assert.ok(NAV.some((item) => item.href === "#/diary"));
});

test("開発室日誌：第4回の原稿がそのまま入り、#/diary/diary-4 へ辿れる", () => {
  const e = DIARY_ENTRIES[3];
  assert.equal(e.number, "第4回");
  assert.equal(e.date, "2026.12.18");
  assert.equal(e.title, "「消さずにもどる」が本当に守られているか。やめる・もどる側まで必ず確かめる決まりを作った日");
  assert.equal(e.lines.length, 5);
  assert.equal(e.lesson, "「ちゃんと動く」を確かめるだけでは足りない。「うっかり押しても、ちゃんと戻れる」まで確かめて、はじめて安心して使えるアプリになる。");
  const text = decode(renderToStaticMarkup(<Diary />));
  assert.ok(text.includes("今回のお届け（4本）"));
  assert.deepEqual(parseHash("#/diary/diary-4"), { page: "diary", scrollTo: "diary-4" });
});
