import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { Home } from "../src/pages/Home";
import { Works } from "../src/pages/Works";
import { parseHash } from "../src/App";

const removed = /tenki9|テンキナイン|INDUSTRY WEATHER FORECAST/i;
const readPublic = (path: string) => readFileSync(join("public", path), "utf8");

test("掲載を終えたサービス：ホームとつくったものに紹介・キービジュアルがない", () => {
  for (const html of [renderToStaticMarkup(<Home />), renderToStaticMarkup(<Works />)]) {
    assert.doesNotMatch(html, removed);
    assert.ok(!html.includes("MVP開発中"));
    assert.ok(!html.includes("新プロダクト"));
    assert.ok(!html.includes("業界天気予報"));
    assert.ok(!html.includes("dangerouslySetInnerHTML"));
    assert.ok(!html.includes("innerHTML"));
  }
  assert.ok(renderToStaticMarkup(<Works />).includes('data-testid="works-workspace"'));
});

test("掲載を終えたサービス：以前の URL はホームを表示し、削除した区画へ移動しない", () => {
  assert.deepEqual(parseHash("#/tenki9"), { page: "home" });
});

test("掲載を終えたサービス：キービジュアルは公開フォルダにない", () => {
  assert.ok(!existsSync("public/images/tenki9-key-visual.jpg"));
  assert.ok(!existsSync("public/images/tenki9-key-visual.svg"));
});

test("掲載を終えたサービス：実績・電子名刺の公開ページに掲載がなく、おすすめの3件は残る", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = join(dir, e.name);
      return e.isDirectory() ? walk(p) : [p];
    });
  for (const dir of ["showcase", "meishi"]) {
    for (const file of walk(join("public", dir))) {
      assert.doesNotMatch(file, removed);
      assert.doesNotMatch(readFileSync(file).toString("utf8"), removed);
    }
  }
  for (const html of [renderToStaticMarkup(<Works />), readPublic("showcase/index.html")]) {
    for (const title of ["ハーネス設計・見積もりシステム", "AI同時通訳アプリ", "お風呂写真から掃除方法を返すLINEボット（準備中）"]) {
      assert.ok(html.includes(title), title);
    }
  }
});
