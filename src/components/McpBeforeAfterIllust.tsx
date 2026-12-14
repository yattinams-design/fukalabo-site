/**
 * 「Amss MCPとは」イメージ絵（下書き・公開前）
 * 使う前／使ったあとの対比図。文字は SVG の <text> で描く（画像に焼き込まない）。
 * PC 幅は左右並び、携帯幅は上下並びの2つの SVG を CSS で切り替える。
 * 絵の言葉は、公開ページの本文にある言い方だけを使う。
 */

const NAVY = "#163044";
const INK = "#1a3144";
const SOFT = "#3e5366";
const LINE = "#c9bfae";
const BEFORE_BG = "#f6f3ee";
const AFTER_BG = "#f4f7fa";
const WARN = "#8a3b2a";
const WARN_BG = "#fbefea";
const GREY = "#5f6b78";
const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", Meiryo, sans-serif';

const ALT =
  "使う前と使ったあとの対比図。使う前（よくある作りの一例）：AI が社内の資料を使うとき、資料を外に見せる操作までそのまま進められることがあり、社外へ出てしまうことがあります。記録がない、または普通のファイルなので、あとから書き換えられても気づきにくいことがあります。Amss MCP を使ったあと：AI は Amss MCP の受付窓口を通って社内の資料を使います。受付窓口の下から続く、社外へ見せる道は鍵つきで、担当者が許可したときだけ開きます。誰が・いつ・何をしたかは、書き換えると分かる記録に残ります。許されていない頼みはその場で断ります。";

function Robot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <line x1="32" y1="4" x2="32" y2="14" stroke={NAVY} strokeWidth="3" />
      <circle cx="32" cy="4" r="4" fill={NAVY} />
      <rect x="6" y="14" width="52" height="40" rx="10" fill="#ffffff" stroke={NAVY} strokeWidth="3" />
      <circle cx="23" cy="33" r="4.5" fill={NAVY} />
      <circle cx="41" cy="33" r="4.5" fill={NAVY} />
      <rect x="24" y="43" width="16" height="3.5" rx="1.75" fill={NAVY} />
      <text x="32" y="76" textAnchor="middle" fontSize="22" fontWeight="700" fill={NAVY}>AI</text>
    </g>
  );
}

function Docs({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <rect x="8" y="0" width="48" height="58" rx="5" fill="#ffffff" stroke={NAVY} strokeWidth="3" />
      <path d="M40 0v14h16" fill="#e8eef4" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
      <line x1="18" y1="26" x2="46" y2="26" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="36" x2="46" y2="36" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="46" x2="36" y2="46" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Person({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <circle cx="24" cy="16" r="13" fill="#ffffff" stroke={NAVY} strokeWidth="3" />
      <path d="M4 52c0-13 9-21 20-21s20 8 20 21" fill="#ffffff" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function SealBook({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <rect x="0" y="0" width="46" height="56" rx="4" fill="#ffffff" stroke={NAVY} strokeWidth="3" />
      <line x1="9" y1="14" x2="30" y2="14" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
      <line x1="9" y1="24" x2="30" y2="24" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
      <line x1="9" y1="34" x2="24" y2="34" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
      <circle cx="38" cy="44" r="13" fill={NAVY} />
      <path d="M32 44l4.5 4.5 8-9" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Lock({ x, y, s = 1, color = SOFT }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <path d="M7 13V9a7 7 0 0 1 14 0v4" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <rect x="2" y="13" width="24" height="18" rx="4" fill="#ffffff" stroke={color} strokeWidth="3" />
      <circle cx="14" cy="22" r="2.5" fill={color} />
    </g>
  );
}

function StopMark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill="#ffffff" stroke={NAVY} strokeWidth="3.5" />
      <line x1="9" y1="35" x2="35" y2="9" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = NAVY, dashed = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const horiz = y1 === y2;
  return (
    <g aria-hidden="true">
      <line x1={x1} y1={y1} x2={horiz ? x2 - 10 : x2} y2={horiz ? y2 : y2 - 10} stroke={color} strokeWidth="4" strokeDasharray={dashed ? "8 7" : undefined} strokeLinecap="round" />
      {horiz ? (
        <path d={"M" + (x2 - 12) + " " + (y2 - 9) + "L" + x2 + " " + y2 + "L" + (x2 - 12) + " " + (y2 + 9) + "Z"} fill={color} />
      ) : (
        <path d={"M" + (x2 - 9) + " " + (y2 - 12) + "L" + x2 + " " + y2 + "L" + (x2 + 9) + " " + (y2 - 12) + "Z"} fill={color} />
      )}
    </g>
  );
}

function Pill({ x, y, w, h, text, fg, bg, stroke, size = 22 }: { x: number; y: number; w: number; h: number; text: string; fg: string; bg: string; stroke: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={bg} stroke={stroke} strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight="700" fill={fg}>{text}</text>
    </g>
  );
}

/** PC 幅：左右並び（viewBox 1080×600） */
function Wide() {
  return (
    <svg className="mcp-illust mcp-illust-wide" viewBox="0 0 1080 688" role="img" aria-labelledby="mcp-illust-wide-title" fontFamily={FONT} data-testid="mcp-illust-wide">
      <title id="mcp-illust-wide-title">{ALT}</title>

      {/* 左：使う前 */}
      <rect x="8" y="8" width="500" height="672" rx="24" fill={BEFORE_BG} stroke={LINE} strokeWidth="2" />
      <Pill x={118} y={28} w={280} h={50} text="使う前" fg="#ffffff" bg={SOFT} stroke={SOFT} size={26} />
      <text x="258" y="104" textAnchor="middle" fontSize="20" fill={SOFT}>（よくある作りの一例）</text>

      <Robot x={40} y={150} />
      <Arrow x1={128} y1={184} x2={196} y2={184} color={SOFT} />
      <Docs x={206} y={150} />
      <text x="238" y="236" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>社内の資料</text>
      <Arrow x1={286} y1={184} x2={366} y2={184} color={WARN} dashed />
      <rect x="378" y="146" width="104" height="76" rx="14" fill={WARN_BG} stroke={WARN} strokeWidth="3" strokeDasharray="8 6" />
      <text x="430" y="192" textAnchor="middle" fontSize="26" fontWeight="700" fill={WARN}>社外へ</text>

      <rect x="32" y="270" width="452" height="140" rx="16" fill="#ffffff" stroke={LINE} strokeWidth="2" />
      <text x="52" y="312" fontSize="24" fontWeight="700" fill={WARN}>AI がそのまま進める</text>
      <text x="52" y="350" fontSize="22" fill={INK}>資料を外に見せる操作まで、</text>
      <text x="52" y="384" fontSize="22" fill={INK}>そのまま進められることがあります。</text>

      <rect x="32" y="426" width="452" height="140" rx="16" fill="#ffffff" stroke={LINE} strokeWidth="2" />
      <text x="52" y="474" fontSize="24" fontWeight="700" fill={WARN}>記録がない・気づきにくい</text>
      <text x="52" y="506" fontSize="22" fill={INK}>記録がない、または普通のファイル。</text>
      <text x="52" y="540" fontSize="22" fill={INK}>あとから書き換えに気づきにくい。</text>

      {/* 真ん中の矢印 */}
      <Arrow x1={520} y1={300} x2={560} y2={300} color={NAVY} />

      {/* 右：使ったあと */}
      <rect x="572" y="8" width="500" height="672" rx="24" fill={AFTER_BG} stroke={NAVY} strokeWidth="3" />
      <Pill x={652} y={28} w={340} h={50} text="Amss MCP を使ったあと" fg="#ffffff" bg={NAVY} stroke={NAVY} size={26} />

      <Robot x={590} y={124} s={0.85} />
      <Arrow x1={652} y1={154} x2={676} y2={154} />
      <rect x="682" y="110" width="124" height="88" rx="14" fill={NAVY} />
      <text x="744" y="146" textAnchor="middle" fontSize="21" fontWeight="700" fill="#ffffff">Amss MCP</text>
      <text x="744" y="176" textAnchor="middle" fontSize="21" fontWeight="700" fill="#ffffff">受付窓口</text>
      <Arrow x1={812} y1={154} x2={826} y2={154} />
      <Docs x={830} y={122} s={0.85} />
      <text x="858" y="228" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>社内の資料</text>
      {/* 社外へ：受付窓口の下から点線で下り、右へ。鍵つき */}
      <path d="M744 202 L744 274 L902 274" fill="none" stroke={GREY} strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" />
      <path d="M898 265 L910 274 L898 283 Z" fill={GREY} aria-hidden="true" />
      <rect x="912" y="222" width="146" height="104" rx="14" fill="#f1f3f5" stroke={GREY} strokeWidth="3" strokeDasharray="8 6" />
      <Lock x={972} y={227} s={0.8} color={GREY} />
      <text x="985" y="270" textAnchor="middle" fontSize="22" fontWeight="700" fill={GREY}>社外へ</text>
      <text x="985" y="294" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>許可した</text>
      <text x="985" y="316" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>ときだけ</text>

      {/* 3つの守り */}
      <rect x="596" y="332" width="452" height="112" rx="16" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <Person x={612} y={354} s={0.95} />
      <text x="684" y="374" fontSize="24" fontWeight="700" fill={NAVY}>担当者が許可</text>
      <text x="684" y="404" fontSize="22" fill={INK}>外に見せる操作は、</text>
      <text x="684" y="430" fontSize="22" fill={INK}>許可したときだけ。</text>

      <rect x="596" y="454" width="452" height="100" rx="16" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <SealBook x={614} y={474} s={0.95} />
      <text x="684" y="496" fontSize="24" fontWeight="700" fill={NAVY}>書き換えると分かる記録</text>
      <text x="684" y="532" fontSize="21" fill={INK}>誰が・いつ・何をしたかが残ります。</text>

      <rect x="596" y="566" width="452" height="100" rx="16" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <StopMark x={614} y={592} s={0.95} />
      <text x="684" y="608" fontSize="24" fontWeight="700" fill={NAVY}>許されていない頼みは断る</text>
      <text x="684" y="644" fontSize="22" fill={INK}>断ったことも記録に残ります。</text>
    </svg>
  );
}

/** 携帯幅：上下並び（viewBox 360×1000） */
function Narrow() {
  return (
    <svg className="mcp-illust mcp-illust-narrow" viewBox="0 0 360 1172" role="img" aria-labelledby="mcp-illust-narrow-title" fontFamily={FONT} data-testid="mcp-illust-narrow">
      <title id="mcp-illust-narrow-title">{ALT}</title>

      {/* 上：使う前 */}
      <rect x="4" y="4" width="352" height="488" rx="20" fill={BEFORE_BG} stroke={LINE} strokeWidth="2" />
      <Pill x={90} y={18} w={180} h={46} text="使う前" fg="#ffffff" bg={SOFT} stroke={SOFT} size={24} />
      <text x="180" y="88" textAnchor="middle" fontSize="19" fill={SOFT}>（よくある作りの一例）</text>

      <Robot x={22} y={104} s={0.9} />
      <Arrow x1={100} y1={134} x2={134} y2={134} color={SOFT} />
      <Docs x={140} y={106} s={0.9} />
      <text x="168" y="184" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>社内の資料</text>
      <Arrow x1={206} y1={134} x2={244} y2={134} color={WARN} dashed />
      <rect x="250" y="106" width="94" height="60" rx="12" fill={WARN_BG} stroke={WARN} strokeWidth="3" strokeDasharray="8 6" />
      <text x="297" y="144" textAnchor="middle" fontSize="24" fontWeight="700" fill={WARN}>社外へ</text>

      <rect x="18" y="200" width="324" height="134" rx="14" fill="#ffffff" stroke={LINE} strokeWidth="2" />
      <text x="34" y="232" fontSize="22" fontWeight="700" fill={WARN}>AI がそのまま進める</text>
      <text x="34" y="268" fontSize="20" fill={INK}>資料を外に見せる操作まで、</text>
      <text x="34" y="294" fontSize="20" fill={INK}>そのまま進められる</text>
      <text x="34" y="320" fontSize="20" fill={INK}>ことがあります。</text>

      <rect x="18" y="344" width="324" height="134" rx="14" fill="#ffffff" stroke={LINE} strokeWidth="2" />
      <text x="34" y="376" fontSize="22" fontWeight="700" fill={WARN}>記録がない・気づきにくい</text>
      <text x="34" y="412" fontSize="20" fill={INK}>記録がない、または</text>
      <text x="34" y="438" fontSize="20" fill={INK}>普通のファイル。あとから</text>
      <text x="34" y="464" fontSize="20" fill={INK}>書き換えに気づきにくい。</text>

      {/* 下向き矢印 */}
      <Arrow x1={180} y1={500} x2={180} y2={534} color={NAVY} />

      {/* 下：使ったあと */}
      <rect x="4" y="544" width="352" height="624" rx="20" fill={AFTER_BG} stroke={NAVY} strokeWidth="3" />
      <Pill x={36} y={558} w={288} h={46} text="Amss MCP を使ったあと" fg="#ffffff" bg={NAVY} stroke={NAVY} size={24} />

      <Robot x={22} y={620} s={0.9} />
      <Arrow x1={100} y1={650} x2={130} y2={650} />
      <rect x="136" y="618" width="116" height="66" rx="12" fill={NAVY} />
      <text x="194" y="646" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">Amss MCP</text>
      <text x="194" y="672" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">受付窓口</text>
      <Arrow x1={258} y1={650} x2={284} y2={650} />
      <Docs x={290} y={620} s={0.85} />
      <text x="294" y="704" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>社内の資料</text>
      {/* 社外へ：受付窓口の下から点線で下りる。鍵つき */}
      <line x1="194" y1="688" x2="194" y2="706" stroke={GREY} strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round" aria-hidden="true" />
      <path d="M185 704 L194 716 L203 704 Z" fill={GREY} aria-hidden="true" />
      <rect x="104" y="718" width="180" height="100" rx="12" fill="#f1f3f5" stroke={GREY} strokeWidth="3" strokeDasharray="7 5" />
      <Lock x={181} y={723} s={0.85} color={GREY} />
      <text x="194" y="772" textAnchor="middle" fontSize="22" fontWeight="700" fill={GREY}>社外へ</text>
      <text x="194" y="802" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>許可したときだけ</text>

      <rect x="18" y="830" width="324" height="100" rx="14" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <Person x={30} y={852} s={0.85} />
      <text x="90" y="870" fontSize="22" fontWeight="700" fill={NAVY}>担当者が許可</text>
      <text x="90" y="900" fontSize="19" fill={INK}>外に見せる操作は、</text>
      <text x="90" y="922" fontSize="19" fill={INK}>許可したときだけ。</text>

      <rect x="18" y="940" width="324" height="100" rx="14" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <SealBook x={32} y={960} s={0.85} />
      <text x="90" y="980" fontSize="22" fontWeight="700" fill={NAVY}>書き換えると分かる記録</text>
      <text x="90" y="1010" fontSize="19" fill={INK}>誰が・いつ・何をしたかが</text>
      <text x="90" y="1032" fontSize="19" fill={INK}>残ります。</text>

      <rect x="18" y="1050" width="324" height="100" rx="14" fill="#ffffff" stroke={NAVY} strokeWidth="2" />
      <StopMark x={32} y={1076} s={0.85} />
      <text x="86" y="1090" fontSize="21" fontWeight="700" fill={NAVY}>許されていない頼みは断る</text>
      <text x="86" y="1118" fontSize="19" fill={INK}>断ったことも</text>
      <text x="86" y="1144" fontSize="19" fill={INK}>記録に残ります。</text>
    </svg>
  );
}

export function McpBeforeAfterIllust() {
  return (
    <figure className="mcp-illust-figure" data-testid="mcp-illust">
      <Wide />
      <Narrow />
      <figcaption className="mcp-note">※「使う前」は、よくある作りの一例です。すべての仕組みがこうだという意味ではありません。</figcaption>
    </figure>
  );
}

export const MCP_ILLUST_ALT = ALT;
