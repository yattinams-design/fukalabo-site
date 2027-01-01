// 公開物の文言・安全検査（r4）
// 対象：公開に出るもの全部 = index.html・public/・src/（文言とデータ）・README・docs、
//       さらに dist/（ビルド後の公開物。あれば）も、禁止語・非公開の禁則語・危険な書き方を検査する。
// 結果はファイル名と行番号つきで出す。1件でもあれば終了コード 1。
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { loadSiteAllowlist, hasBlockedPrivateWord } from "./site-public-allowlist.mjs";

const ROOT = resolve(process.argv.find((a) => a.startsWith("--root="))?.slice(7) ?? ".");
const requireDist = process.argv.includes("--require-dist");
const allowMissingPrivate = process.argv.includes("--allow-missing-private-list");

// 公開してよい禁止語（文言の言い回し）。非公開の禁則語（本名・テスター名・内部名など）は別ファイル。
const banned = [
  "攻" + "性防壁",
  "ヒーローのすぐ下",
  "掲載位置の確認",
  "通信設定は、会社の運用ルールとあわせて整えます",
  "2枚目の理由",
  "受付中",
  "お客様",
  "APK",
  "POC",
  "poc",
  "準備中・送信されません",
  "送信されません",
  "送信はシミュレーション",
];

// 非公開の禁則語一覧：サイトのフォルダの外に置き、中身を本文・報告に写さない。
// 承認済みの公式お問い合わせ窓口（この1件だけ）。検査の前に、この文字列だけを取り除いてから禁止語・非公開語・メールを探す。
const APPROVED_CONTACT = "yattinams@gmail.com";
const APPROVED_SUPPORT = "yasuhiro@tenki9.com";
const stripApproved = (text) => text.split(APPROVED_CONTACT).join(" ").split(APPROVED_SUPPORT).join(" ");

const PRIVATE_LIST = process.env.FUKALABO_PRIVATE_LIST ?? resolve(ROOT, "..", "fukalabo-private-kinsoku-list.txt");

const required = [
  "設立準備中（2027年1月設立予定）",
  "ご意見はフォームで受け付けています",
  "メール作成画面を開く",
  "メールソフトが開いたら「送信」を押して完了です。",
  "株式会社フカラボ",
  "書き換え自体を物理的に防ぐものではありません",
  "自動遮断防壁（反撃なし・標準搭載（提供中））",
  "定款に掲げる予定",
  "静岡県裾野市",
  "誰もがエージェントを持つ時代に向けて",
  "なぜ今、必要なのか",
  "掲載イメージ（サンプル・今後実際のご感想へ差し替え予定）",
  "今後、実演や勉強会にご参加いただいた方のご感想を、ご承諾のうえで順次掲載します",
  "確かめるのは MCP 経路（AI と社内データをつなぐ受付窓口）のみです。窓口自身の社外通信は 0 回です。AI 本体や他のソフトの社外通信は、お客さま側の設定・運用ルール次第（MCP の外）です。",
  "自動遮断防壁（反撃なし）",
  "新人教育（オンボーディング・習得ステップの見える化）",
  "チーム・業務の目標管理と振り返り",
  "子どもから新人、管理職、経営層まで、同じ9マスの仕組みでつながります。",
  "小さい子どもから現場の大人まで",
  "初回相談無料／ご予算と規模に合わせて個別にお見積もりします",
  "初回相談無料",
  "身近な業務のAI相談・体験",
  "AIアシスタントのカスタム導入・業務自動化",
  "少人数・地域事業者向けのやさしいAI研修・定着サポート",
  "@341vvwmg",
  "標準搭載（提供中）",
  "提供中",
  "9マス並走シート（3×3の簡易図）",
  "サーバーとデータベースとは？",
  "Amss MCP",
  "ふりかえる",
  "相談する",
  "会社概要・お問い合わせ",
];

const TEXT_EXT = /\.(tsx?|css|html|md|svg|json|txt|vcf)$/i;
const DIST_EXT = /\.(js|css|html|svg|json|txt|vcf)$/i;
const SKIP_DIRS = new Set(["node_modules", "scripts", "tests", ".git", ".tmp-tests"]);
const DEV_SKIP_DIRS = new Set(["node_modules", ".git", ".tmp-tests"]);

function walk(dir, ext, acc = [], skip = SKIP_DIRS) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, ext, acc, skip);
    else if (ext.test(name) && name !== "package-lock.json") acc.push(path);
  }
  return acc;
}

// 追加の検査対象は設定で管理する。許可一覧の ON/OFF に関係なく検査する。
const scanConfig = JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "site-privacy-scan.config.json"), "utf8")).scan ?? {};
const PUBLIC_JS_EXT = /\.[cm]?js$/i;
const publicFiles = walk(join(ROOT, "public"), scanConfig.publicJavaScript === false ? TEXT_EXT : new RegExp(TEXT_EXT.source + "|" + PUBLIC_JS_EXT.source, "i"));
const sourceFiles = [
  ...walk(join(ROOT, "src"), TEXT_EXT),
  ...publicFiles,
  ...walk(join(ROOT, "docs"), TEXT_EXT),
  ...["index.html", "README.md", "package.json"].map((n) => join(ROOT, n)).filter(existsSync),
];
// 開発用の scripts・tests と、依存関係のロックファイルは非公開語を検査する。
const DEV_EXT = /\.(?:[cm]?[jt]sx?|json|md|txt|vcf|html|css|svg|sh|py|ya?ml)$/i;
const devFiles = [...new Set([
  ...[...new Set(["scripts", "tests", ".github/workflows", ...(scanConfig.developmentDirectories ?? [])])].flatMap((d) => walk(join(ROOT, d), DEV_EXT, [], DEV_SKIP_DIRS)),
  ...[...new Set(["package-lock.json", "vite.config.ts", ...(scanConfig.developmentFiles ?? [])])].map((n) => join(ROOT, n)).filter(existsSync),
])].filter((f) => !sourceFiles.includes(f));
const distDir = join(ROOT, "dist");
// dist は公開物なので、scripts・tests という名前のフォルダも検査する。
const DIST_SKIP_DIRS = new Set([...SKIP_DIRS].filter((name) => name !== "scripts" && name !== "tests"));
const distFiles = walk(distDir, DIST_EXT, [], DIST_SKIP_DIRS);
if (requireDist && distFiles.length === 0) {
  console.error("dist がありません。先に npm run build を実行してください。");
  process.exit(1);
}

// 以前から公開済みの静的ページ（/meishi/・/samurai-path/・/web-amss/ と旧 CSS）は、
// 中身が sha256 で固定したものと完全一致するときだけ検査の対象外にする（既存のまま変更しないため）。
// 1 文字でも変われば通常どおり検査する。
const staticExistingPath = join(ROOT, "scripts", "static-existing-sha256.json");
const staticExisting = existsSync(staticExistingPath) ? JSON.parse(readFileSync(staticExistingPath, "utf8")) : {};
const isUnchangedStatic = (file, base) => {
  const rel = file.slice(base.length + 1).split("\\").join("/");
  const want = staticExisting[rel];
  if (!want) return false;
  return createHash("sha256").update(readFileSync(file)).digest("hex") === want;
};
let staticSkipped = 0;

const errors = [];
const hit = (file, line, message) => errors.push(`${relative(ROOT, file)}:${line}: ${message}`);

function scanLines(file, test) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((text, index) => test(text, index + 1));
}

let privateWords = [];
if (existsSync(PRIVATE_LIST)) {
  privateWords = readFileSync(PRIVATE_LIST, "utf8")
    .split(/\r?\n/)
    .map((w) => w.trim())
    .filter((w) => w && !w.startsWith("#"));
} else if (!allowMissingPrivate) {
  console.error(`非公開の禁則語一覧が見つかりません（${PRIVATE_LIST}）。--allow-missing-private-list で一時的に省けます。`);
  process.exit(1);
}

let siteAllowlist = [];
try {
  const configArg = process.argv.find((a) => a.startsWith("--site-privacy-config="));
  siteAllowlist = loadSiteAllowlist(ROOT, configArg?.slice("--site-privacy-config=".length));
} catch (e) {
  console.error(e instanceof Error ? e.message : "公式サイトの許可一覧を読み込めません");
  process.exit(1);
}

// 公開しているデモや公式ページの URL は、識別部分をハッシュで照合する設定から読む。
const urlConfigPath = resolve(dirname(fileURLToPath(import.meta.url)), "site-privacy-scan.config.json");
const hashedUrlRules = JSON.parse(readFileSync(urlConfigPath, "utf8")).hashedUrlRules ?? [];
const HASHED_URL_RULES = hashedUrlRules.map((r) => ({ pattern: new RegExp(r.pattern), sha256: r.sha256 }));
const ALLOWED_URL_BASE = /^https?:\/\/(www\.w3\.org\/|react\.dev\/|fukalabo-preview\.pages\.dev\/|fukalabo-en-preview\.pages\.dev\/|amss-ai-room\.amss-team\.workers\.dev\/voice\?from=(fukalabo|web-amss)$|tenki9\.com\/|line\.me\/R\/ti\/p\/@341vvwmg$)/;
const ALLOWED_URL = {
  test(url) {
    if (ALLOWED_URL_BASE.test(url)) return true;
    return HASHED_URL_RULES.some((r) => {
      const m = r.pattern.exec(url);
      return Boolean(m && m[1] && createHash("sha256").update(m[1]).digest("hex") === r.sha256);
    });
  },
};

for (const file of devFiles) {
  const rel = relative(ROOT, file).split(sep).join("/");
  scanLines(file, (rawText, line) => {
    const text = stripApproved(rawText);
    privateWords.forEach((word, i) => {
      if (hasBlockedPrivateWord(text, word, i, rel, siteAllowlist)) hit(file, line, `非公開の禁則語（一覧の ${i + 1} 行目）`);
    });
  });
}

for (const file of [...sourceFiles, ...distFiles]) {
  const isDist = file.startsWith(distDir);
  if (isUnchangedStatic(file, isDist ? distDir : join(ROOT, "public"))) { staticSkipped++; continue; }
  const isCode = !isDist && (/\.(tsx?|html)$/.test(file) || /\.[cm]?js$/i.test(file));
  scanLines(file, (rawText, line) => {
    const text = stripApproved(rawText);
    for (const word of banned) if (text.includes(word)) hit(file, line, `禁止語「${word}」`);
    privateWords.forEach((word, i) => {
      const rel = relative(ROOT, file).split(sep).join("/");
      if (hasBlockedPrivateWord(text, word, i, rel, siteAllowlist)) hit(file, line, `非公開の禁則語（一覧の ${i + 1} 行目）`);
    });
    if (/dangerouslySetInnerHTML|\beval\s*\(|new Function\s*\(/.test(text) && isCode) hit(file, line, "危険な書き方（innerHTML 直書き・eval）");
    if (/\.innerHTML\s*=/.test(text) && isCode) hit(file, line, "innerHTML への代入");
    if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text) && !/@(fontsource|vitejs|types)\//.test(text) && !/@media|@import|@font-face|@keyframes|@supports/.test(text))
      hit(file, line, "承認されていないメールアドレスのような表記");
    // mailto: の宛先は承認済みの公式窓口だけ（上で取り除いた後に mailto: が残っていれば別の宛先）。大文字小文字の違いも許さない。
    // mailto: の宛先は、承認済みの公式窓口そのもの、または定数 CONTACT_EMAIL を差し込む書き方だけを許す。
    // 「mailto: リンク」のような説明文（後ろが英数字・記号でない）は対象外。
    for (const m of rawText.matchAll(/mailto:([^\s"'\`)>]*)/gi)) {
      const target = m[1];
      if (target === "" || target.startsWith(APPROVED_CONTACT) || target.startsWith(APPROVED_SUPPORT) || /^\$\{\w+\}/.test(target)) continue;
      hit(file, line, "承認されていない mailto: の宛先");
    }
    if (rawText.toLowerCase().includes(APPROVED_CONTACT) && !rawText.includes(APPROVED_CONTACT))
      hit(file, line, "公式窓口のメールアドレスの書き方（大文字小文字）が違います");
    if (rawText.toLowerCase().includes(APPROVED_SUPPORT) && !rawText.includes(APPROVED_SUPPORT))
      hit(file, line, "公式サポート窓口のメールアドレスの書き方（大文字小文字）が違います");
    for (const m of text.matchAll(/https?:\/\/[^\s"'<>)]+/g)) {
      if (!ALLOWED_URL.test(m[0])) hit(file, line, `外部 URL（${m[0].slice(0, 60)}）`);
    }
    if (!isDist) {
      if (/[¥￥]/.test(text) || /[0-9０-９,]+\s*円/.test(text)) hit(file, line, "金額の表記");
      if (/0\d{1,4}-\d{1,4}-\d{3,4}/.test(text)) hit(file, line, "電話番号のような表記");
    }
  });
}

// ビルドでまとめた JS に、許可した元ファイル以上の出現がないことを確かめる。
const countWord = (text, word) => stripApproved(text).toLowerCase().split(word).length - 1;
for (const e of siteAllowlist) {
  if (e.type !== "public") continue;
  const bundleIndexes = e.files.map((f, i) => (f.includes("*") ? i : -1)).filter((i) => i >= 0);
  if (!bundleIndexes.length) continue;
  let bundled = 0;
  let firstBundle;
  for (const file of distFiles) {
    const rel = relative(ROOT, file).split(sep).join("/");
    if (!bundleIndexes.some((i) => e.matches[i](rel))) continue;
    const n = countWord(readFileSync(file, "utf8"), e.word);
    bundled += n;
    if (n && !firstBundle) firstBundle = file;
  }
  if (!bundled) continue;
  const word = privateWords[e.listItem - 1];
  let allowed = 0;
  if (word && word.toLowerCase() === e.word) {
    for (const f of e.files) {
      if (f.startsWith("src/") && existsSync(join(ROOT, f))) allowed += countWord(readFileSync(join(ROOT, f), "utf8"), e.word);
    }
  }
  if (bundled > allowed) hit(firstBundle, 1, `許可した元ファイルより多い非公開の禁則語（一覧の ${e.listItem} 行目）`);
}

const allSource = sourceFiles.filter((f) => f.startsWith(join(ROOT, "src"))).map((f) => readFileSync(f, "utf8")).join("\n");
for (const word of required) if (!allSource.includes(word)) errors.push(`必要な文言がありません: ${word}`);

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`NG: ${errors.length} 件`);
  process.exit(1);
}
console.log(
  `copy check ok（元ファイル ${sourceFiles.length} 本・開発用 ${devFiles.length} 本・公開物 dist ${distFiles.length} 本・禁止語 ${banned.length} 語・非公開の禁則語 ${privateWords.length} 語・必須文言 ${required.length} 件・既存静的ページ（変更なし）${staticSkipped} 本）`,
);
