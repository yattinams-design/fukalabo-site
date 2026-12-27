import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { parseHash } from "../src/App";
import { Layout } from "../src/components/Layout";
import { SheetView } from "../src/components/SheetView";
import { Company } from "../src/pages/Company";
import { Home } from "../src/pages/Home";
import { Knowledge } from "../src/pages/Knowledge";
import { Services } from "../src/pages/Services";
import { Studio } from "../src/pages/Studio";
import { sample } from "./fixtures";

const count = (html: string, needle: string) => html.split(needle).length - 1;

test("#/contact は会社概要の窓口へ", () => {
  assert.deepEqual(parseHash("#/contact"), { page: "company", scrollTo: "contact" });
  assert.deepEqual(parseHash("#/studio"), { page: "studio" });
});

test("ホーム：最初の主ボタンが公式LINE、初回相談無料、範囲の注記は1回", () => {
  const html = renderToStaticMarkup(<Home />);
  const first = html.indexOf('class="btn ');
  assert.ok(html.slice(first, first + 280).includes("公式LINEで相談する"));
  assert.ok(html.includes('data-testid="hero-line"'));
  assert.ok(html.includes('href="https://line.me/R/ti/p/@341vvwmg"'));
  assert.ok(html.includes("初回相談無料"));
  assert.ok(html.includes("@341vvwmg"));
  assert.ok(html.includes('data-testid="hero-voice"'));
  assert.ok(html.includes('href="https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo"'));
  assert.ok(html.includes('target="_blank"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(html.indexOf('data-testid="hero-consult"') < html.indexOf('data-testid="safety-note"'));
  assert.equal(count(html, 'data-testid="safety-note"'), 1);
  assert.ok(count(html, 'href="#/contact"') >= 2);
  assert.ok(html.includes("身近な業務のAI相談・体験"));
  assert.ok(html.includes("AIアシスタントのカスタム導入・業務自動化"));
  assert.ok(html.includes("少人数・地域事業者向けのやさしいAI研修・定着サポート"));
});

test("基礎知識：FAQ は閉じて始まり、注記は1回", () => {
  const html = renderToStaticMarkup(<Knowledge />);
  assert.equal(/<details[^>]*\sopen/.test(html), false);
  assert.ok(count(html, 'data-testid="faq-item"') >= 3);
  assert.equal(count(html, 'data-testid="safety-note"'), 1);
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(html.includes('href="#/contact"'));
});

test("事業内容・会社概要にも相談の導線と窓口の目印", () => {
  const services = renderToStaticMarkup(<Services />);
  assert.ok(services.includes('href="#/contact"'));
  assert.ok(services.includes('href="https://line.me/R/ti/p/@341vvwmg"'));
  assert.ok(services.includes("初回相談無料／ご予算と規模に合わせて個別にお見積もりします"));
  assert.ok(renderToStaticMarkup(<Company />).includes('id="contact"'));
});

test("ヘッダー：「相談する」と「会社案内」（ページ見出しは「会社概要・お問い合わせ」）", () => {
  const html = renderToStaticMarkup(<Layout page="home" hash="">x</Layout>);
  assert.ok(html.includes('data-testid="nav-consult"'));
  assert.ok(html.includes(">会社案内<"));
  assert.ok(!html.includes(">会社概要・お問い合わせ<"));
});

test("フッターに書き込み専用フォームへのリンクがある", () => {
  const html = renderToStaticMarkup(<Layout page="home" hash="">x</Layout>);
  assert.ok(html.includes('data-testid="footer-voice"'));
  assert.ok(html.includes('href="./privacy/"'));
  assert.ok(html.includes('href="./terms/"'));
  assert.ok(html.includes('href="https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo"'));
  assert.ok(html.includes('target="_blank"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.equal(html.includes("amss-ai-room.amss-team.workers.dev/voice?from=web-amss"), false);
  assert.equal(/amss-ai-room\.amss-team\.workers\.dev\/(?!voice\?from=)/.test(html), false);
});

test("スタジオ：消すボタン・個人情報の案内・aria-pressed、h1 は1つ", () => {
  const html = renderToStaticMarkup(<Studio />);
  assert.ok(html.includes('data-testid="clear-draft"'));
  assert.ok(html.includes('data-testid="privacy-note"'));
  assert.equal(html.includes('role="tablist"'), false);
  assert.ok(html.includes('aria-pressed="true"'));
  assert.equal(count(html, "<h1"), 1);
});

test("1枚の題は h2", () => {
  const html = renderToStaticMarkup(<SheetView sheet={sample()} />);
  assert.equal(html.includes("<h1"), false);
  assert.ok(html.includes('class="sheet-title"'));
});
