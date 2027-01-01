import { loadSiteAllowlist, hasBlockedPrivateWord } from "../scripts/site-public-allowlist.mjs";
// 公式サイト専用の許可一覧の試験。ここでは架空の語だけを使う。
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import * as cp from "node:child_process";

test("公式サイト専用の許可一覧と拡張した検査範囲", async (t) => {
  const here = process.cwd();
  const scriptDir = path.join(here, "scripts");
  const checker = path.join(scriptDir, "check-copy.mjs");
  assert.ok(fs.existsSync(checker), "サイトのルートで実行する");
  const base = fs.mkdtempSync(path.join((await import("node:os")).tmpdir(), "fukalabo-allowlist-"));
  const root = path.join(base, "site");
  const list = path.join(base, "private.txt");
  const allow = path.join(base, "allow.json");
  const config = path.join(base, "config.json");
  const card = "test-card-private-name";
  const hashWord = "testhashword";
  const hash = "sha512-abc" + hashWord + "XYZ==";
  const words = Array.from({ length: 22 }, (_, i) => "test-private-word-" + String(i + 1).padStart(2, "0"));
  words[0] = card;
  words[14] = hashWord;
  words[17] = "test-public-app";

  const put = (rel: string, text: string) => {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, text);
  };
  const saveAllow = (data: unknown) => {
    fs.writeFileSync(allow, JSON.stringify(data), { mode: 0o600 });
    fs.chmodSync(allow, 0o600);
  };
  const exactCard = "<h1>" + card + " Test Family</h1>";
  const exactUrl = "アプリ「" + words[17] + "（Test）」";
  const data = {
    schema: 1,
    site: "fukalabo-site",
    entries: [
      { listItem: 1, word: card, type: "public", files: ["public/meishi/index.html", "dist/meishi/index.html"] as string[],
        exactStringsByFile: { "public/meishi/index.html": [exactCard], "dist/meishi/index.html": [exactCard] } as Record<string, string[]> },
      { listItem: 15, word: hashWord, type: "hash", files: ["package-lock.json"], hash },
      { listItem: 18, word: words[17], type: "public", files: ["src/legal.ts", "dist/assets/index-*.js"],
        exactStringsByFile: { "src/legal.ts": [exactUrl], "dist/assets/index-*.js": [exactUrl] } as Record<string, string[]> },
    ],
  };
  const cfg = {
    enabled: true, site: "fukalabo-site", allowlistFile: allow,
    allowedListItems: [1, 2, 4, 15, 18, 21, 22], hashOnlyListItems: [15],
  };
  const saveCfg = () => fs.writeFileSync(config, JSON.stringify(cfg));
  const run = (useConfig = true) => {
    const args = [checker, "--root=" + root, "--require-dist"];
    if (useConfig) args.push("--site-privacy-config=" + config);
    const r = cp.spawnSync(process.execPath, args, {
      encoding: "utf8", env: { ...process.env, FUKALABO_PRIVATE_LIST: list },
    });
    return { status: r.status, output: (r.stdout || "") + (r.stderr || "") };
  };
  const expectPass = () => assert.equal(run().status, 0, "許可された内容は検査を通る");
  const expectBlocked = (rel: string) => {
    const r = run();
    assert.notEqual(r.status, 0, "許可外の内容は検査で止まる: " + rel);
    assert.ok(r.output.includes(rel), "検出したファイルが表示される: " + rel);
    for (const w of [card, hashWord, words[17]]) assert.ok(!r.output.includes(w), "検査結果に非公開語を出さない");
  };

  try {
    put("package.json", JSON.stringify({ name: "fukalabo" }));
    const source = fs.readFileSync(checker, "utf8");
    const requiredBlock = source.split("const required = [")[1].split("\n];")[0];
    const required = [...requiredBlock.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => JSON.parse('"' + x[1] + '"'));
    put("src/required.ts", required.join("\n"));
    put("public/meishi/index.html", exactCard);
    put("dist/meishi/index.html", exactCard);
    put("src/legal.ts", '<a href="' + exactUrl + '">demo</a>');
    put("dist/assets/index-ABC123.js", '"' + exactUrl + '"');
    put("package-lock.json", JSON.stringify({ integrity: hash }));
    fs.writeFileSync(list, words.join("\n") + "\n");
    saveAllow(data);
    saveCfg();

    await t.test("許可一覧があれば、指定ファイルの語は通る", () => {
      expectPass();
      cfg.enabled = false; saveCfg();
      expectBlocked("public/meishi/index.html");
      cfg.enabled = true; saveCfg();
    });

    await t.test("同じ語でも許可外のファイルでは止まる", () => {
      for (const rel of ["src/other.ts", "dist/other.html", "public/meishi/other.vcf", "dist/meishi/other.vcf", "scripts/nested/check.mjs", "tests/other.test.ts", "package-lock.json"]) {
        const p = path.join(root, rel);
        const existed = fs.existsSync(p);
        const before = existed ? fs.readFileSync(p, "utf8") : "";
        put(rel, before + "\n" + card + "\n");
        expectBlocked(rel);
        if (existed) fs.writeFileSync(p, before); else fs.rmSync(p);
      }
      expectPass();
    });

    await t.test("ハッシュの例外は同じファイルの同じハッシュだけ", () => {
      put("package-lock.json", JSON.stringify({ integrity: hash }) + "\n" + hashWord);
      expectBlocked("package-lock.json");
      put("package-lock.json", JSON.stringify({ integrity: hash + "changed" }));
      expectBlocked("package-lock.json");
      put("package-lock.json", JSON.stringify({ integrity: "sha512-other" + hashWord + "==" }));
      expectBlocked("package-lock.json");
      put("package-lock.json", JSON.stringify({ integrity: hash }));
      put("src/hash.ts", hash);
      expectBlocked("src/hash.ts");
      fs.rmSync(path.join(root, "src/hash.ts"));
      expectPass();
    });

    await t.test("ビルド成果物に増えた語は止まる", () => {
      put("dist/assets/index-ABC123.js", '"' + exactUrl + '" "' + exactUrl + '"');
      expectBlocked("dist/assets/index-ABC123.js");
      put("dist/assets/index-ABC123.js", '"' + exactUrl + '"');
      put("dist/assets/nested/index-ABC123.js", words[17]);
      expectBlocked("dist/assets/nested/index-ABC123.js");
      fs.rmSync(path.join(root, "dist/assets/nested"), { recursive: true });
      expectPass();
    });


    await t.test("README と check-copy.mjs の内部メモは、同じ語でも止まる", () => {
      for (const rel of ["README.md", "scripts/check-copy.mjs"]) {
        put(rel, "内部メモ: " + card + "\n");
        expectBlocked(rel);
        // 過去の許可範囲が残っていても、登録した完全な文字列以外は通さない。
        const first = data.entries[0] as typeof data.entries[0] & { exactStringsByFile: Record<string, string[]> };
        const legacy = structuredClone(data);
        const entry = legacy.entries[0] as typeof first;
        entry.files.push(rel);
        entry.exactStringsByFile[rel] = [exactCard];
        saveAllow(legacy);
        expectBlocked(rel);
        put(rel, exactCard + "\n内部メモ: " + card + "\n");
        expectBlocked(rel);
        put(rel, exactCard + "\n");
        expectPass();
        saveAllow(data);
        expectBlocked(rel);
        fs.rmSync(path.join(root, rel));
      }
      expectPass();
    });

    await t.test("許可するのはファイルごとの完全な文字列だけ", () => {
      const rel = "public/meishi/index.html";
      for (const value of [card, "<h1>" + card + " Other Family</h1>", exactCard.toUpperCase(), exactCard + "\n" + card, exactCard + card]) {
        put(rel, value);
        expectBlocked(rel);
      }
      put(rel, exactCard);

      const source = "src/legal.ts";
      const original = fs.readFileSync(path.join(root, source), "utf8");
      for (const value of [
        words[17],
        "アプリ「" + words[17] + "（Other）」",
        "メモ：" + words[17],
      ]) {
        put(source, value);
        expectBlocked(source);
      }
      put(source, original);

      // URL の前後を変えた別の URL も許可しない。
      const url = "https://" + words[17] + ".example.test/demo/";
      const urlData = structuredClone(data);
      const urlEntry = urlData.entries[2] as typeof data.entries[2] & { exactStringsByFile: Record<string, string[]> };
      urlEntry.exactStringsByFile = { "src/legal.ts": [url], "dist/assets/index-*.js": [url] };
      saveAllow(urlData);
      const loaded = loadSiteAllowlist(root, config);
      const blocked = (text: string) => hasBlockedPrivateWord(text, words[17], 17, source, loaded);
      assert.equal(blocked('"' + url + '"'), false);
      for (const value of [
        words[17],
        url + "internal",
        url + "?internal=1",
        "https://other.example.test/" + url,
        "prefix" + url,
        url.replace("https://", "http://"),
      ]) assert.equal(blocked(value), true, "登録した URL と異なる表記は止まる");
      saveAllow(data);

      // 同じ語でも、別ファイルにだけ登録した文字列は通さない。
      const restricted = structuredClone(data);
      const entry = restricted.entries[0] as typeof data.entries[0] & { exactStringsByFile: Record<string, string[]> };
      entry.exactStringsByFile["dist/meishi/index.html"] = ["<p>" + card + "</p>"];
      saveAllow(restricted);
      expectBlocked("dist/meishi/index.html");
      saveAllow(data);
      expectPass();
    });

    await t.test("vCard は登録した行全体だけを許可する", () => {
      const rel = "public/meishi/card.vcf";
      const line = "FN:" + card + " Test Family";
      const vcard = structuredClone(data);
      const entry = vcard.entries[0] as typeof data.entries[0] & { exactStringsByFile: Record<string, string[]> };
      entry.files.push(rel);
      entry.exactStringsByFile[rel] = [line];
      saveAllow(vcard);
      put(rel, line + "\r\n");
      expectPass();
      for (const value of ["NOTE:" + line, line + " changed", "NOTE:" + card]) {
        put(rel, value + "\n");
        expectBlocked(rel);
      }
      fs.rmSync(path.join(root, rel));
      saveAllow(data);
      expectPass();
    });

    await t.test("完全な文字列がない、または語だけの許可は受け付けない", () => {
      const first = { listItem: 1, word: card, type: "public", files: ["public/meishi/index.html"] };
      for (const entry of [
        first,
        { ...first, exactStringsByFile: {} },
        { ...first, exactStringsByFile: { "public/meishi/index.html": [] } },
        { ...first, exactStringsByFile: { "public/meishi/index.html": [card] } },
        { ...first, exactStringsByFile: { "public/meishi/index.html": [" " + card.toUpperCase() + " "] } },
        { ...first, exactStringsByFile: { "public/meishi/index.html": ["unrelated text"] } },
        { ...first, exactStringsByFile: { "public/meishi/index.html": [exactCard], "README.md": [exactCard] } },
      ]) {
        saveAllow({ ...data, entries: [entry] });
        const r = run();
        assert.notEqual(r.status, 0);
        assert.ok(r.output.includes("公式サイトの許可一覧を読み込めません"));
        assert.ok(!r.output.toLowerCase().includes(card));
      }
      saveAllow(data);
      expectPass();
    });

    await t.test("追加したワークフロー・ビルド設定・公開 JS・dist を検査する", () => {
      const files = [
        ".github/workflows/pages.yml",
        "vite.config.ts",
        "public/showcase/showcase.js",
        "dist/scripts/app.js",
        "dist/showcase/scripts/app.js",
        "dist/scripts/nested/scripts/data.txt",
        "dist/tests/app.js",
      ];
      for (const rel of files) {
        put(rel, "// internal note: " + card + "\n");
        expectBlocked(rel);
        cfg.enabled = false; saveCfg();
        expectBlocked(rel);
        cfg.enabled = true; saveCfg();
        put(rel, "// clean\n");
        expectPass();
        fs.rmSync(path.join(root, rel));
      }
      fs.rmSync(path.join(root, ".github"), { recursive: true });
      fs.rmSync(path.join(root, "dist/scripts"), { recursive: true });
      fs.rmSync(path.join(root, "dist/showcase"), { recursive: true });
      fs.rmSync(path.join(root, "dist/tests"), { recursive: true });
      expectPass();
    });

    await t.test("許可一覧がない、権限が広い、対象外サイトでは許可しない", () => {
      fs.chmodSync(allow, 0o644);
      const badMode = run();
      assert.notEqual(badMode.status, 0);
      assert.ok(!badMode.output.includes(card));
      fs.chmodSync(allow, 0o600);
      saveAllow({ ...data, entries: [{ ...data.entries[0], files: ["**"] }] });
      assert.notEqual(run().status, 0);
      saveAllow({ ...data, entries: [{ listItem: 15, word: hashWord, type: "public", files: ["package-lock.json"] }] });
      assert.notEqual(run().status, 0);
      saveAllow(data);
      put("package.json", JSON.stringify({ name: "another-site" }));
      expectBlocked("public/meishi/index.html");
      put("package.json", JSON.stringify({ name: "fukalabo" }));
      fs.rmSync(allow);
      expectBlocked("public/meishi/index.html");
      const missing = run();
      const warnings = missing.output.split(/\r?\n/).filter((line) => line.includes("警告:") && line.includes("許可一覧が見つかりません"));
      assert.equal(warnings.length, 1, "許可一覧がないことを1行で警告する");
      assert.ok(!missing.output.includes(card));
      saveAllow(data);
      expectPass();
      assert.ok(!run().output.includes("許可一覧が見つかりません"));
    });
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});


test("ハッシュで照合する URL は、指定した公開先だけを許可する", async () => {
  const here = process.cwd();
  const checker = path.join(here, "scripts", "check-copy.mjs");
  const base = fs.mkdtempSync(path.join((await import("node:os")).tmpdir(), "fukalabo-url-"));
  try {
    // 実際の許可設定と同じものを使い、公開中の URL と異なる URL を比べる。
    const root = path.join(base, "site");
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.mkdirSync(path.join(root, "public"), { recursive: true });
    fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ name: "fukalabo" }));
    const source = fs.readFileSync(checker, "utf8");
    const required = [...source.split("const required = [")[1].split("\n];")[0].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse('"' + m[1] + '"'));
    fs.writeFileSync(path.join(root, "src", "required.ts"), required.join("\n"));
    const list = path.join(base, "private.txt");
    fs.writeFileSync(list, "test-unrelated-private-word\n");
    const config = path.join(base, "config.json");
    fs.writeFileSync(config, JSON.stringify({ enabled: false, site: "fukalabo-site" }));
    const content = fs.readFileSync(path.join(here, "src", "content.ts"), "utf8");
    const works = fs.readFileSync(path.join(here, "src", "pages", "Works.tsx"), "utf8");
    const game = content.match(/export const RAKU9_URL = "([^"]+)"/)?.[1];
    const demo = works.match(/https:\/\/harness-sample\.apps\.[A-Za-z0-9-]+\.bot/)?.[0];
    assert.ok(game && demo, "公開中の URL がある");
    const run = (url: string) => {
      fs.writeFileSync(path.join(root, "public", "link.html"), '<a href="' + url + '">link</a>');
      return cp.spawnSync(process.execPath, [checker, "--root=" + root, "--site-privacy-config=" + config], {
        encoding: "utf8", env: { ...process.env, FUKALABO_PRIVATE_LIST: list },
      });
    };
    for (const url of [game, demo, demo + "/", "https://react.dev/"]) {
      assert.equal(run(url).status, 0, "公開中の URL は通る");
    }
    const otherGame = new URL(game);
    otherGame.hostname = "other-account.github.io";
    for (const url of [
      otherGame.href,
      game + "?other=1",
      demo + ".other.test",
      demo + "/other",
      "https://harness-sample.apps.other-account.bot",
      "https://unapproved.example.test/",
    ]) {
      const r = run(url);
      assert.notEqual(r.status, 0, "異なる URL は止まる");
      assert.ok(r.stderr.includes("外部 URL"));
    }
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});
