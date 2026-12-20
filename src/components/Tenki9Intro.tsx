/**
 * 新プロダクト「Tenki9（テンキナイン）」の紹介。
 * キービジュアルは public/images/ に置き、押すと別の画面で大きく見られる。
 * 業界・政策の一次情報に基づく企画・調査支援として案内し、個別の売買判断は扱わない。
 */

const IMAGE_SRC = "./images/tenki9-key-visual.jpg";

export const TENKI9_ALT =
  "Tenki9（テンキナイン）のキービジュアル。夜明けの空を背景に、3×3のガラスの9マスが並び、「Tenki9 / INDUSTRY WEATHER FORECAST」と記されています。";

export const TENKI9_LEAD =
  "官公庁・業界団体などの一次情報から、業界ごとの追い風や変化の兆しを「天気予報」のようにひと目で捉え、「9マス（3×3）」で次の一手へ整理できる企画・調査支援ツールです。";

const FEATURES = [
  {
    num: "1",
    title: "業界天気予報",
    text: "晴れ（追い風）・くもり（兆し）・雨（注意）・警報（今すぐ動く）の4段階で、変化を直感的に把握できます。",
  },
  {
    num: "2",
    title: "9マス分解",
    text: "気になった兆しを3×3の9マスで整理し、そのまま提案や企画のたたき台にできます。",
  },
  {
    num: "3",
    title: "ON/OFFモジュール設計",
    text: "必要な業界・テーマだけを足し引きして、シンプルな画面のまま運用できます。",
  },
] as const;

export function Tenki9Intro() {
  return (
    <div className="tenki9-block" data-testid="tenki9-intro">
      <figure className="tenki9-figure">
        <a
          className="tenki9-zoom"
          href={IMAGE_SRC}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tenki9のキービジュアルを大きく表示する（新しい画面で開きます）"
          data-testid="tenki9-zoom"
        >
          <img
            src={IMAGE_SRC}
            alt={TENKI9_ALT}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            data-testid="tenki9-image"
          />
        </a>
        <figcaption className="tenki9-caption">
          画像を押す（タップする）と、大きく表示されます。
        </figcaption>
      </figure>
      <ol className="tenki9-features" aria-label="Tenki9の三つの特徴">
        {FEATURES.map((feature) => (
          <li key={feature.num} className="tenki9-feature">
            <p className="tenki9-feature-num" aria-hidden="true">{feature.num}</p>
            <h3 className="tenki9-feature-title">{feature.title}</h3>
            <p>{feature.text}</p>
          </li>
        ))}
      </ol>
      <p className="bridge-banner">
        業界や政策の一次情報をもとに、変化の兆しを整理するための道具です。最終的な判断は、人が行います。
      </p>
    </div>
  );
}
