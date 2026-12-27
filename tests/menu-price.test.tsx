import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { MENUS, PRICE, PRICE_LEAD } from "../src/content";
import { LINE_ID, LINE_URL } from "../src/contact";
import { Home } from "../src/pages/Home";
import { Services } from "../src/pages/Services";
import { Company } from "../src/pages/Company";
import { Layout } from "../src/components/Layout";

const decode = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("標準メニューは承認済みの三つの表記", () => {
  assert.deepEqual(
    MENUS.map((menu) => menu.title),
    [
      "身近な業務のAI相談・体験",
      "AIアシスタントのカスタム導入・業務自動化",
      "少人数・地域事業者向けのやさしいAI研修・定着サポート",
    ],
  );
  assert.equal(PRICE, "初回相談無料／ご予算と規模に合わせて個別にお見積もりします");
  assert.ok(PRICE_LEAD.includes("二段構え"));
  assert.equal(LINE_ID, "@341vvwmg");
  assert.equal(LINE_URL, "https://line.me/R/ti/p/@341vvwmg");
});

test("事業内容に三つの標準メニューと二段構えの料金案内がある", () => {
  const html = renderToStaticMarkup(<Services />);
  const text = decode(html);
  for (const menu of MENUS) {
    assert.ok(html.includes(`id="${menu.id}"`), menu.id);
    assert.ok(text.includes(menu.title), menu.title);
  }
  assert.ok(html.includes('data-testid="standard-menu"'));
  assert.ok(html.includes('data-testid="price-policy"'));
  assert.ok(text.includes("入口は、始めやすく"));
  assert.ok(text.includes("導入と研修は、継続して支える"));
  assert.equal(/[0-9０-９,]+\s*円/.test(text), false);
  assert.equal(text.includes("導入社数"), false);
});

test("ホーム・会社概要・ヘッダーの相談入口が公式LINE", () => {
  const home = renderToStaticMarkup(<Home />);
  const company = renderToStaticMarkup(<Company />);
  const layout = renderToStaticMarkup(<Layout page="home" hash="">x</Layout>);
  for (const html of [home, company, layout]) {
    assert.ok(html.includes(LINE_URL));
    assert.ok(html.includes("初回相談無料"));
  }
  assert.ok(layout.includes('data-testid="nav-consult"'));
  assert.ok(layout.includes('data-testid="footer-line"'));
});
