import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Home } from "../src/pages/Home";
import { Works } from "../src/pages/Works";
import { parseHash } from "../src/App";
import { TENKI9_ALT, TENKI9_LEAD } from "../src/components/Tenki9Intro";

const decode = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("Tenki9：ホームとつくったものに紹介・キービジュアル・三つの特徴がある", () => {
  for (const html of [renderToStaticMarkup(<Home />), renderToStaticMarkup(<Works />)]) {
    const text = decode(html);
    assert.ok(html.includes('data-testid="tenki9-intro"'));
    assert.ok(html.includes('src="./images/tenki9-key-visual.jpg"'));
    assert.ok(html.includes(`alt="${TENKI9_ALT}"`));
    assert.ok(html.includes('width="1280"'));
    assert.ok(html.includes('height="720"'));
    assert.ok(text.includes("Tenki9（テンキナイン）"));
    assert.ok(text.includes(TENKI9_LEAD));
    assert.ok(text.includes("MVP開発中"));
    for (const t of ["業界天気予報", "9マス分解", "ON/OFFモジュール設計"]) assert.ok(text.includes(t), t);
    assert.ok(text.includes("9マス（3×3）"));
    const intro = html.slice(html.indexOf('data-testid="tenki9-intro"'));
    const introText = decode(intro.slice(0, intro.indexOf("bridge-banner") + 200));
    assert.ok(!introText.includes("マンダラ"));
    assert.ok(!/売買|銘柄|投資助言|投資判断/.test(introText));
    assert.ok(!html.includes("dangerouslySetInnerHTML"));
    assert.ok(!html.includes("innerHTML"));
  }
  assert.ok(renderToStaticMarkup(<Home />).includes('data-testid="tenki9-home"'));
  assert.ok(renderToStaticMarkup(<Works />).includes('data-testid="works-tenki9"'));
});

test("Tenki9：#/tenki9 はホームの紹介へ移動する", () => {
  assert.deepEqual(parseHash("#/tenki9"), { page: "home", scrollTo: "tenki9" });
});

test("Tenki9：キービジュアルの JPEG が公開フォルダにあり、1280×720 である", () => {
  assert.ok(existsSync("public/images/tenki9-key-visual.jpg"));
  const b = readFileSync("public/images/tenki9-key-visual.jpg");
  assert.equal(b[0], 0xff);
  assert.equal(b[1], 0xd8);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) {
      assert.equal(b.readUInt16BE(i + 5), 720);
      assert.equal(b.readUInt16BE(i + 7), 1280);
      break;
    }
    i += 2 + b.readUInt16BE(i + 2);
  }

  const svg = readFileSync("public/images/tenki9-key-visual.svg", "utf8");
  const m = svg.match(/href="data:image\/jpeg,([^"]+)"/);
  assert.ok(m);
  const dec = m![1].replace(/%([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const embedded = Buffer.from(dec, "latin1");
  assert.ok(embedded.equals(b), "SVG 版は JPEG と同じ中身");
});
