// 確認用の画面写真（本番ビルド）。node scripts/screenshots.mjs <出力フォルダ>
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const OUT = process.argv[2]; mkdirSync(OUT, { recursive: true });
const BASE = "http://127.0.0.1:4173"; const PORT = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn("google-chrome", ["--headless=new", `--remote-debugging-port=${PORT}`, "--remote-allow-origins=*", `--user-data-dir=${mkdtempSync(join(tmpdir(), "r4-chrome-"))}`, "--no-sandbox", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 50 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find((t) => t.type === "page"); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {} await sleep(200); }
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const pend = new Map();
ws.addEventListener("message", (m) => { const x = JSON.parse(m.data); if (x.id && pend.has(x.id)) { pend.get(x.id)(x); pend.delete(x.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
console.error("connected"); await send("Page.enable"); console.error("enabled");
for (const [name, hash, w, h, mobile, scroll] of [
  ["sp-home", "#/", 412, 915, true, 0], ["sp-home-2", "#/", 412, 915, true, 900], ["pc-home", "#/", 1280, 800, false, 0],
  ["sp-contact", "#/contact", 412, 915, true, 0], ["sp-contact-form", "#/contact", 412, 915, true, 520], ["pc-contact", "#/contact", 1280, 900, false, 0], ["sp-knowledge", "#/knowledge", 412, 915, true, 600], ["pc-studio", "#/studio", 1280, 800, false, 0], ["sp-menu", "#/", 412, 915, true, -1],
]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
  await send("Page.navigate", { url: `${BASE}/${hash}` }); await sleep(1000);
  if (scroll === -1) await send("Runtime.evaluate", { expression: "document.querySelector('.menu-button').click()" });
  else if (scroll) await send("Runtime.evaluate", { expression: `scrollTo(0, ${scroll})` });
  await sleep(400); console.error("cap", name);
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(OUT, name + ".png"), Buffer.from(r.result.data, "base64"));
}
ws.close(); chrome.kill(); console.log("shots ok");
