import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Home } from "../src/pages/Home";
import { Workspace } from "../src/pages/Workspace";
import { parseHash } from "../src/App";

const decode = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("GB-650：ホームとAI協働ワークスペースに統治基盤の1枚絵・説明・4つの柱がある", () => {
  for (const html of [renderToStaticMarkup(<Home />), renderToStaticMarkup(<Workspace />)]) {
    const text = decode(html);
    assert.ok(html.includes('data-testid="governance-vision"'));
    assert.ok(html.includes('src="./images/ai-governance-vision.svg"'));
    assert.ok(html.includes('href="./images/ai-governance-vision.svg"'));
    assert.ok(/alt="人とAIが安心して一緒に働くプロジェクト統治基盤の全体図/.test(html));
    assert.ok(text.includes("人とAIが安心して一緒に働く仕組み"));
    for (const t of ["責任の見える化", "体制づくりと先読み", "守りと信頼", "失敗から学び、育つ"]) assert.ok(text.includes(t), t);
    assert.ok(!text.includes("AI合同チャット部屋"));
    assert.ok(!html.includes("dangerouslySetInnerHTML"));
  }
  assert.ok(renderToStaticMarkup(<Home />).includes('href="#/workspace/governance"'));
  assert.ok(renderToStaticMarkup(<Workspace />).includes('id="governance"'));
});

test("GB-650：#/workspace/governance は取り組みの節へ移動する", () => {
  assert.deepEqual(parseHash("#/workspace/governance"), { page: "workspace", scrollTo: "governance" });
  assert.deepEqual(parseHash("#/workspace/guest"), { page: "workspace", scrollTo: "guest-entrance" });
});

test("GB-650：画像ファイルが公開フォルダにある（JPEG・1280×720）と、同じ中身の SVG 版", () => {
  assert.ok(existsSync("public/images/ai-governance-vision.jpg"));
  const svg = readFileSync("public/images/ai-governance-vision.svg", "utf8");
  const m = svg.match(/href="data:image\/jpeg,([^"]+)"/);
  assert.ok(m);
  const dec = m![1].replace(/%([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  assert.ok(Buffer.from(dec, "latin1").equals(readFileSync("public/images/ai-governance-vision.jpg")), "SVG 版は JPEG と同じ中身");
  const b = readFileSync("public/images/ai-governance-vision.jpg");
  assert.equal(b[0], 0xff);
  assert.equal(b[1], 0xd8);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xc3) {
      assert.equal(b.readUInt16BE(i + 5), 720);
      assert.equal(b.readUInt16BE(i + 7), 1280);
      return;
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  assert.fail("SOF not found");
});
