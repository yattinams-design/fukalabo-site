import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { Company } from "../src/pages/Company";
import { Home } from "../src/pages/Home";
import { Knowledge } from "../src/pages/Knowledge";
import { Services } from "../src/pages/Services";
import { Studio } from "../src/pages/Studio";

test("お問い合わせ：正式窓口・メール作成ボタン・コピーがあり、仮表示がない", () => {
  const html = renderToStaticMarkup(<Company />);
  assert.ok(html.includes('data-testid="open-mail"'));
  assert.ok(html.includes("メール作成画面を開く"));
  assert.ok(html.includes('href="mailto:yattinams@gmail.com"'));
  assert.ok(html.includes('data-testid="copy-address"'));
  assert.ok(html.includes("お名前"));
  assert.ok(html.includes("会社名・団体名（任意）"));
  assert.ok(html.includes("送信」を押して完了です"));
  for (const bad of ["お問い合わせ（準備中）", "送信されません", "窓口は、準備中", "窓口は準備中"]) assert.equal(html.includes(bad), false, bad);
  const m = html.match(/href="(mailto:[^"]+)"[^>]*data-testid="open-mail"/);
  assert.ok(m, "open-mail の href");
  assert.ok(m![1].startsWith("mailto:yattinams@gmail.com?subject="));
});

test("お問い合わせ：公式LINEが相談の入口で、フォームとメールも残っている", () => {
  const html = renderToStaticMarkup(<Company />);
  assert.ok(html.includes('data-testid="contact-line"'));
  assert.ok(html.includes('data-testid="contact-line-link"'));
  assert.ok(html.includes("公式LINEで相談する"));
  assert.ok(html.includes("初回相談無料"));
  assert.ok(html.includes("@341vvwmg"));
  assert.ok(html.includes('data-testid="contact-voice"'));
  assert.ok(html.includes('data-testid="contact-voice-link"'));
  assert.ok(html.includes("ご意見・お問い合わせ"));
  assert.ok(html.includes("メールでのご相談"));
  const lineAt = html.indexOf('data-testid="contact-line-link"');
  const voiceAt = html.indexOf('data-testid="contact-voice-link"');
  const mailAt = html.indexOf('data-testid="open-mail"');
  assert.ok(lineAt >= 0 && voiceAt > lineAt && mailAt > voiceAt);
  assert.ok(html.includes('href="https://line.me/R/ti/p/@341vvwmg"'));
  assert.ok(html.includes('href="https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo"'));
  assert.ok(html.includes('target="_blank"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.equal(html.includes("マンダラ"), false);
});

test("全ページの描画に POC 表記がない", () => {
  for (const el of [<Home />, <Services />, <Knowledge />, <Studio />, <Company />]) {
    assert.equal(/poc/i.test(renderToStaticMarkup(el)), false);
  }
});
