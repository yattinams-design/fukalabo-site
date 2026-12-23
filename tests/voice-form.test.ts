import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const webAmss = readFileSync(resolve(root, "public/web-amss/index.html"), "utf8");
const voiceFuka = "https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo";
const voiceAmss = "https://amss-ai-room.amss-team.workers.dev/voice?from=web-amss";

test("Web版 Amss：書き込み専用フォームへのリンクだけがあり、外部リンク属性が付いている", () => {
  assert.ok(webAmss.includes("enabled: true"));
  assert.ok(webAmss.includes(voiceAmss));
  assert.equal(webAmss.includes(voiceFuka), false);
  const links = [...webAmss.matchAll(/<a\b[^>]*href="(https:\/\/amss-ai-room\.amss-team\.workers\.dev[^"]*)"[^>]*>/g)];
  assert.ok(links.length >= 3, "nav・窓口・フッター");
  for (const m of links) {
    assert.equal(m[1], voiceAmss);
    assert.ok(m[0].includes('target="_blank"'), m[0]);
    assert.ok(m[0].includes('rel="noopener noreferrer"'), m[0]);
  }
  assert.equal(/amss-ai-room\.amss-team\.workers\.dev\/(?!voice\?from=web-amss)/.test(webAmss), false);
  assert.ok(webAmss.includes("ご意見・お問い合わせ"));
});
