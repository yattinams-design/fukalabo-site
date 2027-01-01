import type { ReactNode } from "react";
/**
 * 「AI協働ワークスペース」イメージ絵（GB-633 改修版・公開前）
 * 人と複数の AI が同じ部屋で相談し、決まったことを依頼にして、一覧・状態ごとの並び・日程表で進め、
 * お客さま・テスター専用の入口まで一つの流れでつながる様子を示す。
 * 文字は SVG の <text> で描く。PC 幅は左右の流れ、携帯幅は上下の流れの2つの SVG を CSS で切り替える。
 * 内部の部屋の名前や入り方は描かない。
 */

const NAVY = "#0b132b";
const INK = "#0b132b";
const SOFT = "#3e5366";
const LINE = "#c9d3dd";
const CARD = "#ffffff";
const PALE = "#f4f7fa";
const TEAL = "#1a2744";
const TEAL_BG = "#f3eee4";
const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", Meiryo, sans-serif';

const ALT =
  "AI協働ワークスペースの流れの図。1 相談する：人と複数の AI が、同じ部屋で相談します。2 依頼にする：話の中で決まったことを、担当・期限つきの依頼にします。3 進める：依頼を、一覧・状態ごとの並び・日程表の3つの見方で確かめます。4 届ける：お客さま・テスター専用の入口から、招待された方が自分の部屋だけを使えます。大事なことを決めるのは、いつも人です。";

function Person({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <circle cx="20" cy="13" r="10" fill={CARD} stroke={NAVY} strokeWidth="3" />
      <path d="M4 40c0-10 7-16 16-16s16 6 16 16z" fill={NAVY} />
    </g>
  );
}

function Robot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="6" stroke={TEAL} strokeWidth="3" />
      <circle cx="20" cy="0" r="3" fill={TEAL} />
      <rect x="3" y="6" width="34" height="26" rx="7" fill={CARD} stroke={TEAL} strokeWidth="3" />
      <circle cx="14" cy="19" r="3" fill={TEAL} />
      <circle cx="26" cy="19" r="3" fill={TEAL} />
      <path d="M8 40c0-5 5-8 12-8s12 3 12 8z" fill={TEAL} />
    </g>
  );
}

function ArrowRight({ x, y }: { x: number; y: number }) {
  return (
    <g aria-hidden="true">
      <line x1={x} y1={y} x2={x + 22} y2={y} stroke={NAVY} strokeWidth="4" />
      <path d={"M" + (x + 20) + " " + (y - 9) + " L" + (x + 32) + " " + y + " L" + (x + 20) + " " + (y + 9) + "z"} fill={NAVY} />
    </g>
  );
}

function ArrowDown({ x, y }: { x: number; y: number }) {
  return (
    <g aria-hidden="true">
      <line x1={x} y1={y} x2={x} y2={y + 18} stroke={NAVY} strokeWidth="4" />
      <path d={"M" + (x - 9) + " " + (y + 16) + " L" + x + " " + (y + 28) + " L" + (x + 9) + " " + (y + 16) + "z"} fill={NAVY} />
    </g>
  );
}

function T({ x, y, size = 18, weight = 500, fill = INK, anchor = "middle", children }: { x: number; y: number; size?: number; weight?: number; fill?: string; anchor?: "middle" | "start"; children: string }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} fontFamily={FONT}>
      {children}
    </text>
  );
}

function Num({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g aria-hidden="true">
      <circle cx={x} cy={y} r="16" fill={NAVY} />
      <T x={x} y={y + 6} size={18} weight={700} fill="#ffffff">{n}</T>
    </g>
  );
}

/** 依頼カード（小さな四角と文字の線） */
function TaskChip({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <g aria-hidden="true">
      <rect x={x} y={y} width={w} height="26" rx="6" fill={PALE} stroke={LINE} strokeWidth="1.5" />
      <rect x={x + 7} y={y + 8} width="10" height="10" rx="2" fill={NAVY} />
      <T x={x + 24} y={y + 18} size={14} anchor="start" fill={INK}>{label}</T>
    </g>
  );
}

function Wide() {
  const cols = [16, 276, 536, 796];
  const W = 228;
  return (
    <svg className="ws-illust ws-illust-wide" viewBox="0 0 1040 400" role="img" aria-label={ALT} data-testid="ws-illust-wide">
      <rect x="1" y="1" width="1038" height="398" rx="18" fill="#fbfcfd" stroke={LINE} strokeWidth="2" />
      {cols.map((x, i) => (
        <rect key={x} x={x} y="24" width={W} height="300" rx="14" fill={i === 3 ? TEAL_BG : CARD} stroke={i === 3 ? TEAL : LINE} strokeWidth="2" />
      ))}
      <ArrowRight x={244} y={174} />
      <ArrowRight x={504} y={174} />
      <ArrowRight x={764} y={174} />

      {/* 1 相談する */}
      <Num x={cols[0] + 28} y={52} n="1" />
      <T x={cols[0] + 54} y={59} size={22} weight={700} anchor="start">相談する</T>
      <Person x={cols[0] + 30} y={84} />
      <Robot x={cols[0] + 96} y={86} s={0.9} />
      <Robot x={cols[0] + 146} y={86} s={0.9} />
      <rect x={cols[0] + 18} y="140" width={W - 36} height="96" rx="12" fill={PALE} stroke={NAVY} strokeWidth="2" />
      <T x={cols[0] + W / 2} y={178} size={18} weight={700}>同じ部屋</T>
      <T x={cols[0] + W / 2} y={206} size={16} fill={SOFT}>人と AI が</T>
      <T x={cols[0] + W / 2} y={228} size={16} fill={SOFT}>一緒に話す</T>
      <T x={cols[0] + W / 2} y={272} size={16}>人と複数の AI が</T>
      <T x={cols[0] + W / 2} y={296} size={16}>同じ部屋で相談</T>

      {/* 2 依頼にする */}
      <Num x={cols[1] + 28} y={52} n="2" />
      <T x={cols[1] + 54} y={59} size={22} weight={700} anchor="start">依頼にする</T>
      <rect x={cols[1] + 18} y="86" width={W - 36} height="150" rx="12" fill={CARD} stroke={NAVY} strokeWidth="2" />
      <rect x={cols[1] + 18} y="86" width={W - 36} height="34" rx="12" fill={NAVY} />
      <rect x={cols[1] + 18} y="106" width={W - 36} height="14" fill={NAVY} />
      <T x={cols[1] + W / 2} y={110} size={17} weight={700} fill="#ffffff">依頼</T>
      <T x={cols[1] + 32} y={146} size={15} anchor="start">担当：決めた人</T>
      <T x={cols[1] + 32} y={172} size={15} anchor="start">期限：決めた日</T>
      <T x={cols[1] + 32} y={198} size={15} anchor="start">状態：これから</T>
      <line x1={cols[1] + 32} y1={212} x2={cols[1] + W - 32} y2={212} stroke={LINE} strokeWidth="1.5" />
      <T x={cols[1] + 32} y={230} size={14} anchor="start" fill={SOFT}>元になった発言つき</T>
      <T x={cols[1] + W / 2} y={272} size={16}>決まったことを</T>
      <T x={cols[1] + W / 2} y={296} size={16}>担当・期限つきで</T>

      {/* 3 進める */}
      <Num x={cols[2] + 28} y={52} n="3" />
      <T x={cols[2] + 54} y={59} size={22} weight={700} anchor="start">進める</T>
      <TaskChip x={cols[2] + 18} y={86} w={W - 36} label="一覧" />
      <g aria-hidden="true">
        {[0, 1, 2].map((k) => (
          <rect key={k} x={cols[2] + 18 + k * 66} y="122" width="60" height="62" rx="6" fill={PALE} stroke={LINE} strokeWidth="1.5" />
        ))}
        {[0, 1, 2].map((k) => (
          <rect key={"b" + k} x={cols[2] + 24 + k * 66} y="130" width="48" height="12" rx="3" fill={k === 1 ? TEAL : NAVY} opacity="0.85" />
        ))}
        <rect x={cols[2] + 24} y="148" width="48" height="12" rx="3" fill={NAVY} opacity="0.5" />
        <rect x={cols[2] + 156} y="148" width="48" height="12" rx="3" fill={TEAL} opacity="0.5" />
      </g>
      <T x={cols[2] + W / 2} y={204} size={14} fill={SOFT}>状態ごとの並び</T>
      <g aria-hidden="true">
        <rect x={cols[2] + 18} y="214" width={W - 36} height="34" rx="6" fill={PALE} stroke={LINE} strokeWidth="1.5" />
        <rect x={cols[2] + 28} y="222" width="90" height="8" rx="4" fill={NAVY} />
        <rect x={cols[2] + 70} y="234" width="110" height="8" rx="4" fill={TEAL} />
      </g>
      <T x={cols[2] + W / 2} y={272} size={16}>一覧・状態ごとの並び・</T>
      <T x={cols[2] + W / 2} y={296} size={16}>日程表で確かめる</T>

      {/* 4 届ける */}
      <Num x={cols[3] + 28} y={52} n="4" />
      <T x={cols[3] + 54} y={59} size={22} weight={700} anchor="start">届ける</T>
      <g aria-hidden="true">
        <rect x={cols[3] + 74} y="88" width="80" height="120" rx="8" fill={CARD} stroke={TEAL} strokeWidth="3" />
        <circle cx={cols[3] + 140} cy="150" r="5" fill={TEAL} />
        <path d={"M" + (cols[3] + 96) + " 208v-96"} stroke={TEAL} strokeWidth="3" />
      </g>
      <T x={cols[3] + W / 2} y={236} size={16} weight={700} fill={TEAL}>専用の部屋へ</T>
      <T x={cols[3] + W / 2} y={272} size={16}>招待された方が</T>
      <T x={cols[3] + W / 2} y={296} size={16}>自分の部屋だけ使う</T>

      <rect x="16" y="340" width="1008" height="44" rx="10" fill={NAVY} />
      <T x={520} y={369} size={19} weight={700} fill="#ffffff">大事なことを決めるのは、いつも人です。</T>
    </svg>
  );
}

function Narrow() {
  const rows = [16, 196, 376, 556];
  const H = 150;
  return (
    <svg className="ws-illust ws-illust-narrow" viewBox="0 0 360 800" role="img" aria-label={ALT} data-testid="ws-illust-narrow">
      <rect x="1" y="1" width="358" height="798" rx="18" fill="#fbfcfd" stroke={LINE} strokeWidth="2" />
      {rows.map((y, i) => (
        <rect key={y} x="16" y={y} width="328" height={H} rx="14" fill={i === 3 ? TEAL_BG : CARD} stroke={i === 3 ? TEAL : LINE} strokeWidth="2" />
      ))}
      <ArrowDown x={180} y={166} />
      <ArrowDown x={180} y={346} />
      <ArrowDown x={180} y={526} />

      {/* 1 */}
      <Num x={44} y={rows[0] + 28} n="1" />
      <T x={70} y={rows[0] + 35} size={22} weight={700} anchor="start">相談する</T>
      <Person x={40} y={rows[0] + 58} s={1.1} />
      <Robot x={96} y={rows[0] + 60} />
      <Robot x={146} y={rows[0] + 60} />
      <rect x="206" y={rows[0] + 54} width="122" height="56" rx="10" fill={PALE} stroke={NAVY} strokeWidth="2" />
      <T x={267} y={rows[0] + 88} size={18} weight={700}>同じ部屋</T>
      <T x={180} y={rows[0] + 136} size={17}>人と複数の AI が、同じ部屋で相談</T>

      {/* 2 */}
      <Num x={44} y={rows[1] + 28} n="2" />
      <T x={70} y={rows[1] + 35} size={22} weight={700} anchor="start">依頼にする</T>
      <rect x="36" y={rows[1] + 52} width="150" height="64" rx="10" fill={CARD} stroke={NAVY} strokeWidth="2" />
      <T x={50} y={rows[1] + 78} size={16} anchor="start">担当：決めた人</T>
      <T x={50} y={rows[1] + 104} size={16} anchor="start">期限：決めた日</T>
      <T x={206} y={rows[1] + 80} size={16} anchor="start" fill={SOFT}>元になった</T>
      <T x={206} y={rows[1] + 104} size={16} anchor="start" fill={SOFT}>発言つき</T>
      <T x={180} y={rows[1] + 138} size={17}>決まったことを、担当・期限つきで</T>

      {/* 3 */}
      <Num x={44} y={rows[2] + 28} n="3" />
      <T x={70} y={rows[2] + 35} size={22} weight={700} anchor="start">進める</T>
      {[0, 1, 2].map((k) => (
        <g key={k} aria-hidden="true">
          <rect x={36 + k * 100} y={rows[2] + 54} width="88" height="56" rx="8" fill={PALE} stroke={LINE} strokeWidth="1.5" />
        </g>
      ))}
      <T x={80} y={rows[2] + 88} size={17} weight={700}>一覧</T>
      <T x={180} y={rows[2] + 88} size={15} weight={700}>状態ごとの並び</T>
      <T x={280} y={rows[2] + 88} size={17} weight={700}>日程表</T>
      <T x={180} y={rows[2] + 138} size={17}>3つの見方で、進み具合を確かめる</T>

      {/* 4 */}
      <Num x={44} y={rows[3] + 28} n="4" />
      <T x={70} y={rows[3] + 35} size={22} weight={700} anchor="start">届ける</T>
      <g aria-hidden="true">
        <rect x="52" y={rows[3] + 52} width="52" height="62" rx="6" fill={CARD} stroke={TEAL} strokeWidth="3" />
        <circle cx="94" cy={rows[3] + 84} r="4" fill={TEAL} />
      </g>
      <T x={124} y={rows[3] + 78} size={17} weight={700} anchor="start" fill={TEAL}>専用の部屋へ</T>
      <T x={124} y={rows[3] + 104} size={16} anchor="start">招待された方だけ</T>
      <T x={180} y={rows[3] + 138} size={17}>お客さま・テスターの専用の部屋へ</T>

      <rect x="16" y="726" width="328" height="58" rx="10" fill={NAVY} />
      <T x={180} y={750} size={18} weight={700} fill="#ffffff">大事なことを決めるのは、</T>
      <T x={180} y={774} size={18} weight={700} fill="#ffffff">いつも人です。</T>
    </svg>
  );
}

export function WorkspaceIllust({ children }: { children?: ReactNode }) {
  return (
    <figure className="ws-illust-figure" data-testid="ws-illust">
      <Wide />
      <Narrow />
      {children}
      <figcaption className="ws-illust-caption">
        相談する → 依頼にする → 進める → 届ける。同じ部屋の会話が、そのまま仕事の進み具合になります。
      </figcaption>
    </figure>
  );
}
