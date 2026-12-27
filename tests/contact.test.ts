import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMailto, CONTACT_EMAIL, contactBody, contactSubject, copyText, COPY_FALLBACK, COPY_OK, LINE_ID, LINE_LABEL, LINE_URL, VOICE_FORM_ENABLED, VOICE_FORM_LABEL, VOICE_FORM_URL } from "../src/contact";

const input = { name: "山田 & 花子", organization: "テスト株式会社", topic: "社内データ連携", message: "一行目\n二行目 <b>?a=b&c=d#e</b>" };

test("公式LINEの ID・URL・表示名が定数で決まる", () => {
  assert.equal(LINE_ID, "@341vvwmg");
  assert.equal(LINE_URL, "https://line.me/R/ti/p/@341vvwmg");
  assert.equal(LINE_LABEL, "公式LINEで相談する");
});

test("書き込み専用フォームの URL・表示名・表示 ON が定数で決まる", () => {
  assert.equal(VOICE_FORM_ENABLED, true);
  assert.equal(VOICE_FORM_LABEL, "ご意見・お問い合わせ");
  assert.equal(VOICE_FORM_URL, "https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo");
  const url = new URL(VOICE_FORM_URL);
  assert.equal(url.pathname, "/voice");
  assert.equal(url.searchParams.get("from"), "fukalabo");
});

test("mailto は公式窓口あてで、件名・本文が URL エンコードされている", () => {
  const href = buildMailto(input);
  assert.ok(href.startsWith("mailto:" + CONTACT_EMAIL + "?subject="));
  const url = new URL(href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(decodeURIComponent(url.searchParams.get("subject") ?? ""), contactSubject(input));
  assert.equal(decodeURIComponent(url.searchParams.get("body") ?? ""), contactBody(input));
  // 生の & ? # 空白 日本語が残っていない（別の項目として解釈されない）
  const query = href.slice(href.indexOf("?") + 1).replace("&body=", "");
  assert.equal(/[\s&#<>\u3000-\u9fff]/.test(query), false);
  assert.ok(href.includes("%26") && href.includes("%23"));
});

test("本文にお名前・会社名・種類・相談内容が入る。空欄は（未記入）", () => {
  const body = contactBody(input);
  assert.ok(body.includes("お名前：山田 & 花子"));
  assert.ok(body.includes("会社名・団体名：テスト株式会社"));
  assert.ok(body.includes("ご相談の種類：社内データ連携"));
  assert.ok(body.includes("一行目\n二行目"));
  const empty = contactBody({ name: "", organization: "  ", topic: "その他", message: "" });
  assert.ok(empty.includes("お名前：（未記入）"));
  assert.ok(empty.includes("会社名・団体名：（未記入）"));
});

test("一覧にない種類は先頭の種類に置き換える（件名に入力をそのまま入れない）", () => {
  const s = contactSubject({ ...input, topic: "x&bcc=evil@example.com" });
  assert.equal(s.includes("bcc"), false);
  assert.ok(buildMailto({ ...input, topic: "x?y" }).startsWith("mailto:" + CONTACT_EMAIL + "?subject="));
});

test("制御文字は取り除く", () => {
  const body = contactBody({ ...input, name: "a\u0000b\u0007c", message: "x\u0001y" });
  assert.ok(body.includes("お名前：a b c"));
  assert.equal(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(body), false);
});

test("コピー：成功すると完了を知らせる", async () => {
  const got: string[] = [];
  const r = await copyText(CONTACT_EMAIL, { clipboard: { writeText: async (t: string) => { got.push(t); } } });
  assert.deepEqual(got, [CONTACT_EMAIL]);
  assert.deepEqual(r, { ok: true, message: COPY_OK });
});

test("コピー：失敗したら代わりの方法を試し、それもだめなら長押しで選ぶよう案内する", async () => {
  const denied = { writeText: async () => { throw new Error("denied"); } };
  assert.deepEqual(await copyText(CONTACT_EMAIL, { clipboard: denied, fallback: () => true }), { ok: true, message: COPY_OK });
  const r = await copyText(CONTACT_EMAIL, { clipboard: denied, fallback: () => false });
  assert.deepEqual(r, { ok: false, message: COPY_FALLBACK });
  assert.ok(COPY_FALLBACK.includes("長押し"));
  const none = await copyText(CONTACT_EMAIL, { clipboard: null, fallback: () => { throw new Error("x"); } });
  assert.equal(none.ok, false);
});
