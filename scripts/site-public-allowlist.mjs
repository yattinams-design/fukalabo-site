// 公式サイト fukalabo-site の文言検査だけで使う許可一覧。
// 許可する語はリポジトリ外の非公開ファイルに置く。エラーに語を出さない。
import { constants, lstatSync, openSync, fstatSync, readFileSync, closeSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_CONFIG = resolve(dirname(fileURLToPath(import.meta.url)), "site-privacy-scan.config.json");

function fail(reason) {
  throw new Error("公式サイトの許可一覧を読み込めません（" + reason + "）");
}

function exists(p) {
  try { lstatSync(p); return true; } catch (e) {
    if (e.code === "ENOENT") return false;
    return fail("ファイルを確認できない");
  }
}

function matcher(pattern) {
  if (typeof pattern !== "string" || !pattern || pattern.startsWith("/") || pattern.includes(String.fromCharCode(92)) ||
      pattern.split("/").some((p) => ["", ".", ".."].includes(p))) fail("ファイル指定が不正");
  if (!pattern.includes("*")) return (file) => file === pattern;
  // ワイルドカードはビルドで名前が変わる dist/assets の JS だけ。
  const prefix = "dist/assets/";
  const suffix = "*.js";
  if (!pattern.startsWith(prefix) || !pattern.endsWith(suffix)) fail("範囲が広すぎるファイル指定");
  const start = pattern.slice(0, -suffix.length);
  const name = start.slice(prefix.length);
  if (!/^[A-Za-z0-9_-]+-$/.test(name)) fail("範囲が広すぎるファイル指定");
  return (file) => {
    if (!file.startsWith(start) || !file.endsWith(".js")) return false;
    const middle = file.slice(start.length, -3);
    return /^[A-Za-z0-9_-]+$/.test(middle);
  };
}

function parse(text) {
  try { return JSON.parse(text); } catch { return fail("JSON が不正"); }
}

function inside(parent, child) {
  const r = relative(parent, child);
  return r === "" || (!r.startsWith(".." + sep) && r !== ".." && !isAbsolute(r));
}

export function loadSiteAllowlist(root, configArg) {
  const configPath = configArg ? resolve(configArg) : DEFAULT_CONFIG;
  if (!exists(configPath)) return fail("設定ファイルがない");
  const config = parse(readFileSync(configPath, "utf8"));
  if (!config || config.site !== "fukalabo-site" || typeof config.enabled !== "boolean") fail("設定が不正");
  if (!config.enabled) return [];
  const pkgPath = resolve(root, "package.json");
  if (!exists(pkgPath) || parse(readFileSync(pkgPath, "utf8")).name !== "fukalabo") return [];
  if (typeof config.allowlistFile !== "string" || !isAbsolute(config.allowlistFile)) fail("許可一覧の場所が不正");
  const file = resolve(config.allowlistFile);
  if (inside(resolve(root), file)) fail("許可一覧がサイト内にある");
  // 非公開ファイルがない環境（CI など）では、何も許可しない。
  if (!exists(file)) {
    console.error("警告: 公式サイトの許可一覧が見つかりません。どの語も許可せずに検査します。");
    return [];
  }

  let data;
  let fd;
  try {
    fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW);
    const st = fstatSync(fd);
    if (!st.isFile() || (st.mode & 0o777) !== 0o600) fail("権限は 600 の通常ファイルが必要");
    data = parse(readFileSync(fd, "utf8"));
  } catch (e) {
    if (e instanceof Error && e.message.startsWith("公式サイトの許可一覧")) throw e;
    fail("ファイルを読み込めない");
  } finally {
    if (fd !== undefined) closeSync(fd);
  }

  if (!data || data.schema !== 1 || data.site !== "fukalabo-site" || !Array.isArray(data.entries)) fail("対象サイトまたは形式が不正");
  if (!Array.isArray(config.allowedListItems) || !Array.isArray(config.hashOnlyListItems)) fail("設定が不正");
  return data.entries.map((e) => {
    if (!e || typeof e.word !== "string" || !e.word || !Number.isInteger(e.listItem) ||
        !config.allowedListItems.includes(e.listItem) || !Array.isArray(e.files) || e.files.length === 0 ||
        !["public", "hash"].includes(e.type)) fail("項目が不正");
    if (e.type === "hash") {
      if (typeof e.hash !== "string" || !e.hash || e.files.some((f) => typeof f !== "string" || f.includes("*")) ||
          !e.hash.toLowerCase().includes(e.word.toLowerCase())) fail("ハッシュの指定が不正");
    } else if (config.hashOnlyListItems.includes(e.listItem)) fail("ハッシュだけの項目");
    const matches = e.files.map(matcher);
    let exactStringsByFile = null;
    if (e.type === "public") {
      const byFile = e.exactStringsByFile;
      if (!byFile || typeof byFile !== "object" || Array.isArray(byFile)) fail("許可する完全な文字列がない");
      if (Object.keys(byFile).length !== e.files.length || e.files.some((f) => !Object.hasOwn(byFile, f))) fail("許可する文字列のファイル指定が不正");
      for (const f of e.files) {
        const strings = byFile[f];
        if (!Array.isArray(strings) || strings.length === 0) fail("許可する完全な文字列がない");
        for (const exact of strings) {
          if (typeof exact !== "string" || !exact || /[\r\n]/.test(exact) ||
              !exact.toLowerCase().includes(e.word.toLowerCase()) ||
              exact.normalize("NFKC").trim().toLowerCase() === e.word.normalize("NFKC").trim().toLowerCase()) fail("許可する完全な文字列が不正");
        }
      }
      exactStringsByFile = byFile;
    }
    return { word: e.word.toLowerCase(), listItem: e.listItem, type: e.type, hash: e.hash, files: e.files, matches, exactStringsByFile };
  });
}

// 許可された位置の出現だけを除き、同じ語の別の出現が1つでも残れば true。
export function hasBlockedPrivateWord(text, word, index, file, entries) {
  const lower = text.toLowerCase();
  const needle = word.toLowerCase();
  if (!lower.includes(needle)) return false;
  const applicable = entries.filter((e) => e.word === needle && e.listItem === index + 1 && e.matches.some((m) => m(file)));
  if (applicable.length === 0) return true;
  // 元の文字列と小文字化後の長さが違う場合は、例外を適用しない。
  if (text.length !== lower.length) return true;
  const covered = new Uint8Array(text.length);
  for (const e of applicable) {
    if (e.type === "public") {
      e.files.forEach((f, i) => {
        if (!e.matches[i](file)) return;
        for (const exact of e.exactStringsByFile?.[f] ?? []) markExactString(text, covered, exact);
      });
    } else if (e.type === "hash") {
      markExactHash(text, covered, e.hash);
    }
  }
  let pos = lower.indexOf(needle);
  while (pos !== -1) {
    let allowed = true;
    for (let i = pos; i < pos + needle.length; i++) {
      if (!covered[i]) { allowed = false; break; }
    }
    if (!allowed) return true;
    pos = lower.indexOf(needle, pos + 1);
  }
  return false;
}

const isAsciiWord = (c) => /[A-Za-z0-9_]/.test(c);
const isUrlChar = (c) => /^[A-Za-z0-9./:#?&=%+@_~-]$/.test(c);

function markExactString(text, covered, exact) {
  const url = /^(?:https?:\/\/)?[A-Za-z0-9.-]+\.[A-Za-z]{2,}(?:\/|$)/.test(exact) || /^https?:\/\//.test(exact);
  let pos = text.indexOf(exact);
  while (pos !== -1) {
    const end = pos + exact.length;
    const before = pos > 0 ? text[pos - 1] : "";
    const after = end < text.length ? text[end] : "";
    let ok = true;
    if (url) {
      // 前後を書き足した別の URL は許可しない。
      if (before && /[A-Za-z0-9._%+@\/?&=#~-]/.test(before)) ok = false;
      if (after && isUrlChar(after)) ok = false;
    } else {
      if (isAsciiWord(exact[0]) && before && isAsciiWord(before)) ok = false;
      if (isAsciiWord(exact[exact.length - 1]) && after && isAsciiWord(after)) ok = false;
    }
    // vCard の項目は、その1行全体が一致するときだけ許可する。
    if (/^(?:N|FN|X-PHONETIC-[A-Z-]+|URL):/.test(exact)) {
      if (before && before !== "\n") ok = false;
      if (after && after !== "\n" && after !== "\r") ok = false;
    }
    if (ok) covered.fill(1, pos, end);
    pos = text.indexOf(exact, pos + 1);
  }
}

function markExactHash(text, covered, hash) {
  let pos = text.indexOf(hash);
  while (pos !== -1) {
    const end = pos + hash.length;
    const before = pos > 0 ? text[pos - 1] : "";
    const after = end < text.length ? text[end] : "";
    const boundary = (c) => c === "" || !/[A-Za-z0-9+/=_-]/.test(c);
    if (boundary(before) && boundary(after)) covered.fill(1, pos, end);
    pos = text.indexOf(hash, end);
  }
}
