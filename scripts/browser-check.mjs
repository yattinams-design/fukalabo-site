// 本番ビルドを実ブラウザ（ヘッドレス Chrome）で開き、タップ領域・FAQ・相談導線・CSP・「消す」確認・離脱確認を実測する。
// 使い方: npm run build && npx vite preview & ; node scripts/browser-check.mjs [http://127.0.0.1:4173]
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] ?? "http://127.0.0.1:4173";
const PORT = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(process.env.CHROME ?? "google-chrome", [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "r4-chrome-"))}`,
  "--remote-allow-origins=*", "--no-sandbox", "--no-first-run", "--disable-gpu", "about:blank",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ws;
for (let i = 0; i < 50; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    const page = list.find((t) => t.type === "page");
    if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); break; }
  } catch {}
  await sleep(200);
}
if (process.env.DEBUG) console.error("ws", !!ws);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
if (process.env.DEBUG) console.error("ws open");
let id = 0; const pending = new Map(); const events = [];
let dialogHandler = null;
ws.addEventListener("message", (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
  events.push(msg);
  if (msg.method === "Page.javascriptDialogOpening" && dialogHandler) dialogHandler(msg.params);
});
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
  return r.result?.result?.value;
};
await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");

const results = []; let failures = 0;
const check = (name, ok, detail = "") => { if (process.env.DEBUG) console.error(ok ? "PASS" : "FAIL", name); results.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`); if (!ok) failures++; };

async function open(hash, width, height, mobile) {
  if (process.env.DEBUG) console.error("open", hash, width);
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2.625 : 1, mobile });
  await send("Page.navigate", { url: `${BASE}/${hash}` });
  await sleep(900);
}
const SMALL_TARGETS = `(() => {
  const out = [];
  for (const el of document.querySelectorAll('a[href], button, summary, input:not([type=radio]), select, textarea, label.radio')) {
    if (el.closest('.sheet') || el.classList.contains('skip')) continue;
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    if (r.width === 0 || r.height === 0 || st.visibility === 'hidden') continue;
    if (r.height < 47.5 || r.width < 44) out.push((el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 24) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  return out;
})()`;

const pages = ["#/", "#/services", "#/studio", "#/knowledge", "#/company"];
for (const [label, w, h, mobile] of [["スマホ412", 412, 915, true], ["PC1280", 1280, 800, false]]) {
  for (const p of pages) {
    await open(p, w, h, mobile);
    if (mobile) { await evalJs("document.querySelector('.menu-button')?.click()"); await sleep(150); }
    if (p === "#/knowledge") { await evalJs("document.querySelectorAll('.faq details').forEach(d=>d.open=true)"); await sleep(100); }
    const small = await evalJs(SMALL_TARGETS);
    check(`${label} ${p} タップ領域 48px`, small.length === 0, small.join(" / "));
  }
}

// FAQ は閉じて始まる
await open("#/knowledge", 412, 915, true);
const faq = await evalJs("({ total: document.querySelectorAll('.faq details').length, open: document.querySelectorAll('.faq details[open]').length })");
check("FAQ は初期状態で閉じている", faq.total > 0 && faq.open === 0, JSON.stringify(faq));
await evalJs("document.querySelector('.faq summary').click()"); await sleep(100);
check("FAQ はタップで開く", (await evalJs("document.querySelectorAll('.faq details[open]').length")) === 1);

// スマホのファーストビューに「ご意見・お問い合わせ」
await open("#/", 412, 915, true);
const fv = await evalJs("(() => { const line = document.querySelector('[data-testid=hero-line]'); const voice = document.querySelector('[data-testid=hero-voice]'); const consult = document.querySelector('[data-testid=hero-consult]'); const lr = line.getBoundingClientRect(); const vr = voice.getBoundingClientRect(); const cr = consult.getBoundingClientRect(); return { lineBottom: Math.round(lr.bottom), voiceBottom: Math.round(vr.bottom), consultBottom: Math.round(cr.bottom), vh: innerHeight, lineHref: line.getAttribute('href'), lineTarget: line.getAttribute('target'), lineRel: line.getAttribute('rel'), lineLabel: line.textContent.trim(), href: voice.getAttribute('href'), target: voice.getAttribute('target'), rel: voice.getAttribute('rel'), label: voice.textContent.trim(), note: document.body.innerText.includes('初回相談無料') }; })()");
check("スマホの最初の画面に公式LINEの相談入口と「初回相談無料」が入る", fv.lineBottom <= fv.vh && fv.lineLabel === "公式LINEで相談する" && fv.note, JSON.stringify(fv));
check("ホームの公式LINEは友だち追加 URL で、新しいタブ用の属性がある", fv.lineHref === "https://line.me/R/ti/p/@341vvwmg" && fv.lineTarget === "_blank" && fv.lineRel === "noopener noreferrer", JSON.stringify(fv));
check("ホームのフォームリンクは書き込み専用 URL で、新しいタブ用の属性がある", fv.href === "https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo" && fv.target === "_blank" && fv.rel === "noopener noreferrer", JSON.stringify(fv));
await evalJs("document.querySelector('[data-testid=hero-consult]').click()"); await sleep(900);
const contact = await evalJs("(() => { const r = document.getElementById('contact').getBoundingClientRect(); const line = document.querySelector('[data-testid=contact-line-link]'); const voice = document.querySelector('[data-testid=contact-voice-link]'); return { hash: location.hash, top: Math.round(r.top), vh: innerHeight, lineHref: line?.getAttribute('href'), lineTarget: line?.getAttribute('target'), lineRel: line?.getAttribute('rel'), voiceHref: voice?.getAttribute('href'), voiceTarget: voice?.getAttribute('target'), voiceRel: voice?.getAttribute('rel') }; })()");
check("「メールでのご相談」で窓口（お問い合わせ）へ移る", contact.hash === "#/contact" && contact.top < contact.vh, JSON.stringify(contact));
check("窓口の相談入口が公式LINE", contact.lineHref === "https://line.me/R/ti/p/@341vvwmg" && contact.lineTarget === "_blank" && contact.lineRel === "noopener noreferrer", JSON.stringify(contact));
check("窓口に書き込み専用フォームが残っている", contact.voiceHref === "https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo" && contact.voiceTarget === "_blank" && contact.voiceRel === "noopener noreferrer", JSON.stringify(contact));

// 「消す」の確認
await open("#/studio", 1280, 800, false);
await evalJs("localStorage.clear()");
await open("#/studio", 1280, 800, false);
check("下書きが無いとき「消す」は押せない", await evalJs("document.querySelector('[data-testid=clear-draft]').disabled"));
await evalJs("document.querySelector('[data-testid=save-draft]').click()"); await sleep(150);
let dialogs = [];
dialogHandler = (p) => { dialogs.push(p.message); send("Page.handleJavaScriptDialog", { accept: false }); };
await evalJs("setTimeout(() => document.querySelector('[data-testid=clear-draft]').click(), 0)"); await sleep(600);
const keptAfterCancel = await evalJs("localStorage.getItem('fukalabo.sheet.v1') !== null");
check("「消す」で確認が出て、キャンセルなら残る", dialogs.length === 1 && dialogs[0].includes("元に戻せません") && keptAfterCancel, dialogs.join("|"));
dialogs = []; dialogHandler = (p) => { dialogs.push(p.message); send("Page.handleJavaScriptDialog", { accept: true }); };
await evalJs("setTimeout(() => document.querySelector('[data-testid=clear-draft]').click(), 0)"); await sleep(600);
check("確認で OK すると消える", dialogs.length === 1 && (await evalJs("localStorage.getItem('fukalabo.sheet.v1') === null")));

// 未保存のまま別ページへ → 確認、キャンセルで留まる
dialogs = []; dialogHandler = (p) => { dialogs.push(p.message); send("Page.handleJavaScriptDialog", { accept: false }); };
await evalJs("(() => { const i = document.querySelector('[data-testid=field-title]'); i.focus(); i.select(); })()");
await send("Input.insertText", { text: "編集中の題" }); // 本物の入力操作（ユーザー操作として扱われる）
await sleep(150);
await evalJs("setTimeout(() => document.querySelector('[data-testid=nav-services]').click(), 0)"); await sleep(800);
const stay = await evalJs("({ hash: location.hash, title: document.querySelector('[data-testid=field-title]')?.value })");
check("未保存で離れようとすると確認、キャンセルで編集が残る", dialogs.length === 1 && stay.hash === "#/studio" && stay.title === "編集中の題", JSON.stringify(stay));

// 保存失敗（容量超過）の知らせ
await evalJs("Storage.prototype._set = Storage.prototype.setItem; Storage.prototype.setItem = function(){ throw new DOMException('full', 'QuotaExceededError'); }");
await evalJs("document.querySelector('[data-testid=save-draft]').click()"); await sleep(150);
const st = await evalJs("document.querySelector('[data-testid=studio-status]').textContent");
check("容量超過でも止まらず理由を知らせる", st.includes("容量"), st.slice(0, 40));

// 未保存のまま再読込・別サイトへ（beforeunload）でも確認が出る
await evalJs("Storage.prototype.setItem = Storage.prototype._set");
const unloadDialogs = [];
dialogHandler = (p) => { unloadDialogs.push(p.type); send("Page.handleJavaScriptDialog", { accept: true }); };
await send("Page.reload"); await sleep(1200);
// 正式なお問い合わせ窓口（Gmail）
const pagesText = [];
for (const p of pages) {
  await open(p, 412, 915, true);
  pagesText.push(await evalJs("document.body.innerText + ' ' + document.documentElement.outerHTML"));
}
const allText = pagesText.join("\n");
check("全ページに「準備中・送信されません」などの仮表示がない", !/準備中・送信されません|送信されません|送信はシミュレーション|お問い合わせ（準備中）|窓口は準備中|窓口は、準備中/.test(allText));
check("全ページに「POC」表記がない（大文字小文字とも・id やリンク先も含む）", !/poc/i.test(allText));
await open("#/contact", 412, 915, true);
const cm = await evalJs(`(() => {
  const open = document.querySelector('[data-testid=open-mail]');
  const direct = document.querySelector('[data-testid=contact-mailto-direct]');
  return { openHref: open?.getAttribute('href'), openTag: open?.tagName, directHref: direct?.getAttribute('href'), directText: direct?.textContent.trim(),
    copy: !!document.querySelector('[data-testid=copy-address]') };
})()`);
check("宛先アドレスを表示し、mailto:yattinams@gmail.com へのリンクがある", cm.directText === "yattinams@gmail.com" && cm.directHref === "mailto:yattinams@gmail.com", JSON.stringify(cm));
check("「メール作成画面を開く」は mailto:yattinams@gmail.com へのリンク", cm.openTag === "A" && (cm.openHref || "").startsWith("mailto:yattinams@gmail.com?subject="), (cm.openHref || "").slice(0, 60));
for (const [sel, text] of [["contact-name", "山田 太郎"], ["contact-org", "テスト商会"], ["contact-message", "30分の実演について & 相談 #1"]]) {
  await evalJs(`document.querySelector('[data-testid=${sel}]').focus()`);
  await send("Input.insertText", { text });
}
await sleep(200);
const href2 = await evalJs("document.querySelector('[data-testid=open-mail]').getAttribute('href')");
const body2 = decodeURIComponent(new URL(href2).searchParams.get("body") || "");
const subj2 = decodeURIComponent(new URL(href2).searchParams.get("subject") || "");
check("入力内容が mailto の本文・件名に入り、URL エンコードされている", body2.includes("お名前：山田 太郎") && body2.includes("会社名・団体名：テスト商会") && body2.includes("30分の実演について & 相談 #1") && subj2.startsWith("【株式会社フカラボ】お問い合わせ") && !/[ \u3000]/.test(href2) && href2.includes("%26"), body2.replace(/\r?\n/g, " / ").slice(0, 90));
// クリックで mailto が起動するか：ページ側のクリックを記録しつつ、遷移要求（mailto:）を CDP のイベントで拾う
await send("Network.enable").catch(() => {});
await evalJs("window.__mailClicks = []; document.addEventListener('click', (e) => { const a = e.target.closest('a[href^=\"mailto:\"]'); if (a) window.__mailClicks.push(a.getAttribute('href')); }, true);");
const evStart = events.length;
await evalJs("document.querySelector('[data-testid=open-mail]').scrollIntoView({block:'center'})");
const rect = await evalJs("(() => { const r = document.querySelector('[data-testid=open-mail]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
await evalJs("document.querySelector('[data-testid=open-mail]').click()");
await sleep(1000);
const clicks = await evalJs("window.__mailClicks");
const navEvents = events.slice(evStart).filter((e) => JSON.stringify(e.params ?? {}).includes("mailto:")).map((e) => e.method);
const afterClick = await evalJs("({ status: document.querySelector('[data-testid=mail-status]').textContent, url: location.href })");
check("ボタンを押すと mailto:yattinams@gmail.com が起動対象になる", clicks.length === 1 && clicks[0].startsWith("mailto:yattinams@gmail.com?subject="), `clicks=${clicks.length} cdp=${navEvents.join(",") || "なし"}`);
check("押したあと案内「メールソフトが開いたら『送信』を押して完了です」が出て、ページは移動しない", afterClick.status.includes("送信」を押して完了です") && afterClick.url.includes("#/contact"), afterClick.status.slice(0, 40));
await send("Browser.grantPermissions", { permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"], origin: "http://127.0.0.1:4173" }).catch(() => {});
await evalJs("document.querySelector('[data-testid=copy-address]').click()"); await sleep(400);
const copyOk = await evalJs("document.querySelector('[data-testid=copy-status]').textContent");
const clip = await evalJs("navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText().catch(() => '') : ''");
check("ワンタップコピーで宛先がコピーされ、知らせが出る", copyOk.includes("コピーしました") && (clip === "" || clip === "yattinams@gmail.com"), copyOk + " / clipboard=" + clip);
await evalJs("Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) }, configurable: true }); document.execCommand = () => false;");
await evalJs("document.querySelector('[data-testid=copy-address]').click()"); await sleep(400);
const copyNg = await evalJs("document.querySelector('[data-testid=copy-status]').textContent");
check("コピーできないときは長押しで選ぶよう案内する", copyNg.includes("長押し"), copyNg);

// CSP とエラー
await open("#/", 1280, 800, false);
check("未保存のまま再読込・離脱すると確認が出る（beforeunload）", unloadDialogs.includes("beforeunload"), unloadDialogs.join(","));
dialogHandler = null;
const meta = await evalJs("document.querySelector('meta[http-equiv=Content-Security-Policy]')?.content || ''");
check("本番 HTML に CSP（meta）がある", meta.includes("default-src 'self'") && meta.includes("script-src 'self'"));
const bad = events.filter((e) => (e.method === "Log.entryAdded" && (e.params.entry.level === "error" || /Content Security Policy/i.test(e.params.entry.text))) || (e.method === "Runtime.exceptionThrown"))
  .map((e) => (e.params.entry?.text ?? e.params.exceptionDetails?.text ?? "").slice(0, 120));
check("CSP 違反・実行時エラーが 0", bad.length === 0, bad.join(" | "));
const ext = await evalJs("performance.getEntriesByType('resource').map(r => r.name).filter(n => !n.startsWith(location.origin) && !n.startsWith('data:'))");
check("外部への読込が 0", ext.length === 0, ext.join(" "));

console.log(results.join("\n"));
console.log(failures ? `NG: ${failures} 件` : `browser check ok（${results.length} 項目）`);
ws.close(); chrome.kill();
process.exit(failures ? 1 : 0);
