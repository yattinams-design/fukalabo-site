/**
 * 「人とAIが安心して一緒に働くプロジェクト統治基盤」1枚絵（GB-650）
 * 人と複数の AI が一緒に働くとき、責任の所在・体制・守り・学びの4つの柱で安心して進められる仕組みを1枚で示す。
 * 画像は public/images/ に置き、押すと別の画面で大きく見られる（スマホでも文字を確かめられるように）。
 */

const IMAGE_SRC = "./images/ai-governance-vision.svg";

export const GOVERNANCE_ALT =
  "人とAIが安心して一緒に働くプロジェクト統治基盤の全体図。中央に、人とAIが同じ場所で相談する場と課題管理ボードを置き、まわりに4つの柱を並べています。1 責任の見える化：すべてのAIに人間の責任者を置き、不在のときは代理人や上司へ自動で引き継ぎ、部署をまたぐ仕事でも今だれの番かをはっきりさせます。2 組閣と先読み：始めるときに体制を決め、停電・保守・会社の予定との重なりを自動で見つけ、工程表・リスク・意思決定の記録で迷わないようにします。3 守りと信頼：定期的な点検で決まりを確かめ、人もAIも同じ客観的な目安で見守り、安全ブレーキ・持ち出し防止・改ざん防止の記録を備えます。4 失敗から学び、育つ：失敗を責めるのではなく次の教訓に活かし、公平な評価の材料づくりにつなげます。最終承認はいつも人間です。";

const PILLARS = [
  {
    num: "1",
    title: "責任の見える化",
    text: "すべての AI に人間の責任者を置き、担当者が休むときは代理人や上司へ責任がつながります。部署をまたぐ仕事でも、「いま誰の番か」がはっきりします。",
  },
  {
    num: "2",
    title: "体制づくりと先読み",
    text: "プロジェクトを始めるときに体制と役割を決めます。停電・保守・会社の予定との重なりを早めに見つけ、工程・リスク・決めたことの記録で迷わず進められます。",
  },
  {
    num: "3",
    title: "守りと信頼",
    text: "決まりが守られているかを定期的に確かめ、人も AI も同じ客観的な目安で見守ります。いざというときに止められる仕組みと、情報の持ち出し防止、記録の改ざん防止を組み合わせます。",
  },
  {
    num: "4",
    title: "失敗から学び、育つ",
    text: "失敗を責める材料にせず、次に活かす教訓として残します。評価の材料づくりでも公平さを大切にし、最終的な判断は人が行います。",
  },
];

export function GovernanceVision() {
  return (
    <div className="gov-block" data-testid="governance-vision">
      <figure className="gov-figure">
        <a
          className="gov-zoom"
          href={IMAGE_SRC}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="全体図を大きく表示する（新しい画面で開きます）"
          data-testid="governance-zoom"
        >
          <img
            src={IMAGE_SRC}
            alt={GOVERNANCE_ALT}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            data-testid="governance-image"
          />
        </a>
        <figcaption className="gov-caption">
          画像を押す（タップする）と、大きく表示されます。
        </figcaption>
      </figure>
      <ol className="gov-pillars" aria-label="4つの柱">
        {PILLARS.map((p) => (
          <li key={p.num} className="gov-pillar">
            <p className="gov-pillar-num" aria-hidden="true">{p.num}</p>
            <h3 className="gov-pillar-title">{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
      <p className="bridge-banner">大事なことを決めるのは、いつも人です。AI は調べものや下準備、整理を手伝います。</p>
    </div>
  );
}
