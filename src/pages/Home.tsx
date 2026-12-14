import {
  CATCH,
  COMPANY,
  MANDALA_BRIDGE,
  MANDALA_SCENES,
  PILLARS,
  PLACE,
  PRICE,
  OPEN_FOR,
  SCOPE_LINE,
  STATUS,
  TAGLINE,
  WHY_NOW,
} from "../content";
import { ConsultCta } from "../components/ConsultCta";
import { SafetyNote } from "../components/SafetyNote";
import { Voices } from "../components/Voices";
import { DIARY_ENTRIES, DIARY_TITLE } from "../diary";

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">
              {COMPANY}・{PLACE}
            </p>
            <h1>{CATCH}</h1>
            <p className="tagline">{TAGLINE}</p>
            <p className="gloss">
              AI エージェントとは、人と並んで調べものや下ごしらえを進める相棒のことです。
            </p>
            <p className="lead">
              {COMPANY}は、静岡県裾野市を拠点に、中小企業と現場の目線で AI の導入をお手伝いします。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-large" href="#/contact" data-testid="hero-consult">
                相談する
              </a>
              <a className="btn btn-navy" href="#/services">
                事業内容を見る
              </a>
              <a className="btn btn-ghost" href="#/studio">
                1枚資料を作ってみる
              </a>
            </div>
            <p className="lead">
              業務の整理から AI 分身の設計、安全な社内データ連携（Amss MCP × 自動遮断防壁（反撃なし））、文字の少ない 1 枚図解、そして小さい子どもから現場の大人までの基礎教育まで、同じ柱として伴走します。
            </p>
            <ul className="chips">
              <li>{OPEN_FOR}</li>
              <li>{PLACE}</li>
              <li>料金は{PRICE}</li>
            </ul>
          </div>
          <div className="hero-card" aria-hidden="true">
            <p className="hero-card-kicker">9マスで、並走する</p>
            <div className="mini-mandala">
              {["知る", "試す", "残す", "聞く", "一歩", "直す", "ふりかえる", "伝える", "続ける"].map((label, index) => (
                <span key={label} className={index === 4 ? "center" : undefined}>
                  {label}
                </span>
              ))}
            </div>
            <p>{MANDALA_BRIDGE}</p>
          </div>
        </div>
      </section>

      <section className="why" id="why" data-testid="why-section">
        <div className="wrap">
          <p className="eyebrow light">現場に、いま必要な理由</p>
          <h2>なぜ今、必要なのか</h2>
          <p className="why-lead">
            {STATUS}のフカラボが、中小企業の現場にいま必要だと考えている理由は、次の三つです。
          </p>
          <div className="why-grid">
            {WHY_NOW.map((item) => (
              <article key={item.index} className="why-card">
                <p className="index">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <SafetyNote extra={SCOPE_LINE} />
        </div>
      </section>

      <section className="band" id="services-home">
        <div className="wrap">
          <p className="eyebrow">事業の芯</p>
          <h2>事業内容</h2>
          <p className="lead">
            「{CATCH}」。企業の現場支援と、小さい子どもからの基礎教育を、同じ伴走の形でお渡しします。
          </p>
          <div className="vision-grid" id="vision" data-testid="vision-section">
            <article className="vision-card">
              <p className="index">ビジョン</p>
              <h3>小さい子どもからの基礎教育</h3>
              <p>
                企業向けの支援とあわせて、小さい子どもから現場の大人まで、誰もが自分の AI エージェントを安心して使いこなせる基礎教育を、フカラボの大切な柱にしています。次世代向けの AI リテラシーと、学びの土台づくりです。難しい言葉の前に、日常のたとえでお伝えします。
              </p>
            </article>
            <article className="vision-card">
              <p className="index">ビジョン</p>
              <h3>マンダラアートで AI と並走できる仕組み</h3>
              <p>
                目標や課題を、9マスのマンダラアートで見えるようにします。真ん中に大切にしたいこと、周りに一歩ずつを置きます。子どもも大人も、AI エージェントと一緒に進めていけます。
              </p>
              <p className="bridge">{MANDALA_BRIDGE}</p>
            </article>
          </div>
          <div className="scene-grid">
            {MANDALA_SCENES.map((scene) => (
              <article key={scene.title} className="scene-card">
                <h3>{scene.title}</h3>
                <p>{scene.text}</p>
              </article>
            ))}
          </div>
          <p className="bridge-banner">
            {MANDALA_BRIDGE} 家庭での学びも、入社後の習得も、経営の方針も、紙の形は同じです。
          </p>
          <div className="card-grid">
            {PILLARS.map((pillar) => (
              <a key={pillar.id} className="service-card" href={`#/services/${pillar.id}`}>
                <p className="index">{pillar.index}</p>
                <h3>{pillar.title}</h3>
                <p>{pillar.lead}</p>
              </a>
            ))}
          </div>
          <p className="section-link">
            <a className="btn btn-navy" href="#/services">
              事業内容を詳しく見る
            </a>
          </p>
        </div>
      </section>

      <Voices />

      <section className="band diary-home" id="diary-home" data-testid="diary-home-section">
        <div className="wrap">
          <div className="diary-home-card">
            <div>
              <p className="eyebrow">新しいコーナー</p>
              <h2>{DIARY_TITLE}</h2>
              <p>
                人とAIチームが毎日やり取りしながら、アプリや仕組みを少しずつ磨いています。開発室のものづくりの裏側を、初回{DIARY_ENTRIES.length}本でお届けします。
              </p>
            </div>
            <a className="btn btn-navy" href="#/diary" data-testid="diary-home-link">
              開発室日誌を読む
            </a>
          </div>
        </div>
      </section>

      <ConsultCta />

      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <h2>1枚資料を、ブラウザですぐ作れます</h2>
            <p>見本を選んで、言葉を直すだけです。印刷、HTML、Markdown で持ち帰れます。下書きは、このブラウザの中だけに残ります。</p>
          </div>
          <a className="btn btn-primary" href="#/studio">
            スタジオを開く
          </a>
        </div>
      </section>
    </>
  );
}
