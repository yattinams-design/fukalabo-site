import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { Layout } from "../src/components/Layout";
import { Company } from "../src/pages/Company";
import { SUPPORT_EMAIL, PRIVACY_PATH, TERMS_PATH } from "../src/legal";

const privacy = readFileSync("public/privacy/index.html", "utf8");
const terms = readFileSync("public/terms/index.html", "utf8");
const meishi = readFileSync("public/meishi/index.html", "utf8");
const vcf = readFileSync("public/meishi/fujii-yasuhiro.vcf", "utf8");
const pages = [privacy, terms];

test("法務ページの静的ファイルがある", () => {
  assert.equal(existsSync("public/privacy/index.html"), true);
  assert.equal(existsSync("public/terms/index.html"), true);
  assert.equal(existsSync("public/legal.css"), true);
  assert.equal(SUPPORT_EMAIL, "yasuhiro@tenki9.com");
});

test("プライバシーポリシーは日英と公式サポート窓口を載せる", () => {
  assert.ok(privacy.includes("プライバシーポリシー"));
  assert.ok(privacy.includes("Privacy Policy"));
  assert.ok(privacy.includes('lang="en"'));
  assert.ok(privacy.includes(SUPPORT_EMAIL));
  assert.ok(privacy.includes(`mailto:${SUPPORT_EMAIL}`));
  assert.ok(privacy.includes("口癖プロファイルをすべて消す"));
  assert.equal(privacy.includes("[要確認]"), false);
  assert.equal(privacy.includes("[公開前"), false);
  assert.equal(/マンダラ|Mandala/.test(privacy), false);
});

test("利用規約は日英と公式サポート窓口を載せる", () => {
  assert.ok(terms.includes("利用規約"));
  assert.ok(terms.includes("Terms of Service"));
  assert.ok(terms.includes('lang="en"'));
  assert.ok(terms.includes(SUPPORT_EMAIL));
  assert.ok(terms.includes(`mailto:${SUPPORT_EMAIL}`));
  assert.ok(terms.includes("../privacy/"));
  assert.equal(terms.includes("[要確認]"), false);
  assert.equal(/マンダラ|Mandala/.test(terms), false);
});

test("法務ページに個人の住所・電話・下書きメモがない", () => {
  for (const html of pages) {
    assert.equal(/0\d{1,4}-\d{1,4}-\d{3,4}/.test(html), false);
    assert.equal(html.includes("草案"), false);
    assert.equal(html.includes("自宅"), false);
    assert.equal(/fukalabo-preview\.pages\.dev/.test(html), false);
  }
});

test("フッターと会社概要から法務ページへ行ける", () => {
  const footer = renderToStaticMarkup(<Layout page="home" hash="">x</Layout>);
  assert.ok(footer.includes(`href="${PRIVACY_PATH}"`));
  assert.ok(footer.includes(`href="${TERMS_PATH}"`));
  assert.ok(footer.includes('data-testid="footer-privacy"'));
  assert.ok(footer.includes('data-testid="footer-terms"'));
  const company = renderToStaticMarkup(<Company />);
  assert.ok(company.includes(`href="${PRIVACY_PATH}"`));
  assert.ok(company.includes(`href="${TERMS_PATH}"`));
});

test("電子名刺のホームページは公式 GitHub Pages を指し、公式LINEは残る", () => {
  const official = vcf.match(/^URL:(https:\/\/[^\r\n]+)\r?$/m)?.[1] ?? "";
  assert.equal(createHash("sha256").update(official).digest("hex"), "c79875db6883e8c3f482b909b60e8c1fe7656f0a85f924fa66593f2fd2fb5cf9");
  const line = "https://line.me/R/ti/p/@341vvwmg";
  assert.ok(meishi.includes(official));
  assert.equal(meishi.includes("fukalabo-preview.pages.dev"), false);
  assert.ok(meishi.includes(line));
  assert.ok(meishi.includes("@341vvwmg"));
  assert.ok(meishi.includes("公式LINEで相談する"));
  assert.ok(meishi.includes('href="../privacy/"'));
  assert.ok(meishi.includes('href="../terms/"'));
  assert.ok(vcf.includes(`URL:${official}`));
  assert.equal(vcf.includes("fukalabo-preview.pages.dev"), false);
  assert.ok(vcf.includes(line));
});

test("法務ページは新しいブランドマークを使う", () => {
  for (const html of pages) {
    assert.ok(html.includes("../brand/logo-mark-light.svg"));
    assert.equal(html.includes(">深<"), false);
  }
  const footer = renderToStaticMarkup(<Layout page="home" hash="">x</Layout>);
  assert.ok(footer.includes("./brand/logo-mark-light.svg"));
  assert.ok(footer.includes("./brand/logo-mark-dark.svg"));
});
