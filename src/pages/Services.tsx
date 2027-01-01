import { useEffect } from "react";
import { ARTICLES, CATCH, FIRST_CONSULT, MANDALA_BRIDGE, MANDALA_SCENES, MENUS, OPEN_FOR, PILLARS, PRICE, PRICE_LEAD, SCOPE_LINE, STATUS } from "../content";
import { LINE_ID } from "../contact";
import { ConsultCta } from "../components/ConsultCta";
import { LineConsultLink } from "../components/LineConsultLink";
import { SafetyNote } from "../components/SafetyNote";
import { AmssMcpIntro } from "../components/AmssMcpIntro";
import { AiFdeDescription } from "../components/AiFde";

export function Services({ scrollTo }: { scrollTo?: string }) {
  useEffect(() => {
    if (!scrollTo) return;
    document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [scrollTo]);

  return (
    <div className="page">
      <header className="page-hero wrap">
        <p className="eyebrow">三つの標準メニューと、二つのビジョン</p>
        <h1>事業内容</h1>
        <p className="lead">
          「{CATCH}」。ご案内する標準メニューは三つです。相談の入口は公式LINE（{LINE_ID}）で、{FIRST_CONSULT}です。料金は{PRICE}。会社は{STATUS}です。{OPEN_FOR}。
        </p>
        <p className="hero-actions">
          <LineConsultLink className="btn btn-primary btn-large" testId="services-line" />
        </p>
      </header>

      <section className="wrap menu-block" id="menu" data-testid="standard-menu">
        <h2>標準メニュー</h2>
        <p className="lead">
          表記をそろえた三つの柱です。どれが合うかは、公式LINEの初回相談で一緒に考えます。
        </p>
        <div className="menu-list">
          {MENUS.map((menu) => (
            <article key={menu.id} id={menu.id} className="pillar menu-card">
              <p className="index">{menu.index}</p>
              <h3>{menu.title}</h3>
              <p className="menu-audience">{menu.audience}</p>
              <p className="pillar-lead">{menu.lead}</p>
              {menu.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap price-block" id="price" data-testid="price-policy">
        <h2>料金のご案内</h2>
        <p className="price-line">{PRICE}</p>
        <p>{PRICE_LEAD}</p>
        <div className="price-tiers">
          <article>
            <h3>入口は、始めやすく</h3>
            <p>
              身近な業務のAI相談・体験は、まずは気軽に試せる入口です。初回相談は無料です。公式LINEから、いまの困りごとを書いてください。
            </p>
          </article>
          <article>
            <h3>導入と研修は、継続して支える</h3>
            <p>
              カスタム導入とやさしい研修は、対象の仕事の数、参加人数、回数、定着の度合いに合わせて個別にお見積もりします。必要な方には、任意の月額見守りサポートもあります。
            </p>
          </article>
        </div>
      </section>

      <section className="wrap vision-block" id="vision" data-testid="vision-section">
        <h2>フカラボが大切にしているビジョン</h2>
        <div className="vision-grid">
          <article className="vision-card">
            <h3>小さい子どもからの基礎教育</h3>
            <p>
              企業向けの支援とあわせて、「小さい子どもから現場の大人まで、誰もが自分の AI エージェントを安心して使いこなせる基礎教育」を柱にしています。次世代向けの AI リテラシーと、学びの土台づくりです。専門用語を覚える前に、何が得意か、どこは人が決めるかを、日常のたとえでお伝えします。
            </p>
            <p>準備を進めているいまは、教材と学びの場を、ご相談に合わせて一緒に設計します。</p>
          </article>
          <article className="vision-card">
            <h3>9マスで AI と並走できる仕組み</h3>
            <p>
              目標や課題を、9マスで見えるようにします。真ん中に大切にしたいこと、周りにそのための一歩を置きます。子どもも大人も、AI エージェントと並んで、一つずつ進めていけます。
            </p>
            <p className="bridge">{MANDALA_BRIDGE}</p>
          </article>
        </div>
        <h3 className="scene-heading">同じ9マスを使う三つの場面</h3>
        <div className="scene-grid">
          {MANDALA_SCENES.map((scene) => (
            <article key={scene.title} className="scene-card">
              <h3>{scene.title}</h3>
              <p>{scene.text}</p>
            </article>
          ))}
        </div>
        <p className="bridge-banner">
          {MANDALA_BRIDGE} 子ども向けの基礎教育にも、企業の新人教育にも、管理職や経営層の目標管理にも、同じ9マスを使います。
        </p>
        <p className="note">
          企業のチームや業務の目標管理に使うときも、点数を自動で付ける仕組みではありません。日々の積み上げと振り返りを、同じ紙の上で納得しながら話すための道具です。スタジオに「9マス並走シート」の見本があります。
        </p>
      </section>

      <div className="wrap pillar-list">
        <h2>取り組みの詳細</h2>
        {PILLARS.map((pillar) => (
          <article key={pillar.id} id={pillar.id} className="pillar">
            <p className="index">{pillar.index}</p>
            <h2>{pillar.title}</h2>
            <p className="pillar-lead">{pillar.lead}</p>
            {pillar.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {pillar.id === "mcp" ? (
              <>
                <div className="status-grid">
                  <div>
                    <p>
                      <span>提供中</span>
                      専用受付窓口（Amss MCP）の本体
                    </p>
                    <ul className="plain-list">
                      <li>窓口自身の社外通信は 0 回です。</li>
                      <li>封印つき記録帳を備えています。改ざんを検知する仕組みであり、書き換え自体を物理的に防ぐものではありません。</li>
                    </ul>
                  </div>
                  <div>
                    <p>
                      <span>標準搭載（提供中）</span>
                      自動遮断防壁（反撃なし）
                    </p>
                    <ul className="plain-list">
                      <li>怪しい動きの自動ブレーキです。読む仕事は続けられる考え方です。</li>
                      <li>おとりで、すり替えに気づく検知です。</li>
                      <li>相手へ攻め返すことはしません。</li>
                    </ul>
                  </div>
                </div>
                <SafetyNote extra={SCOPE_LINE} />
              </>
            ) : null}
            {pillar.id === "trial" ? <SafetyNote extra={SCOPE_LINE} /> : null}
          </article>
        ))}
      </div>

      <section className="wrap ws-services" id="workspace" aria-labelledby="ws-services-title" data-testid="workspace-services">
        <div className="ws-services-card">
          <p className="eyebrow">人と複数の AI が、同じ場所で働く</p>
          <h2 id="ws-services-title">AI協働ワークスペース</h2>
          <p className="ws-plain">人とAIが同じ部屋で進める仕事場</p>
          <p>
            人と複数の AI が同じ部屋で相談し、決まったことをそのまま依頼にして、一覧・状態ごとの並び・日程表で進められます。振り返りで出た改善点も依頼にして、お客さまやテスターの窓口まで一つにつなげられます。
          </p>
          <p className="ws-status"><span className="mcp-dev-label">開発中（お試し実演できます）</span></p>
          <div className="mcp-next-actions">
            <a className="btn btn-navy mcp-btn" href="#/workspace">AI協働ワークスペースを見る</a>
            <a className="btn btn-ghost mcp-btn" href="#/works">つくったものを見る</a>
          </div>
        </div>
      </section>

      <AiFdeDescription />

      <AmssMcpIntro />

      <section className="wrap articles">
        <h2>定款に掲げる予定の三つの柱</h2>
        <ol>
          {ARTICLES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p>
          基礎教育と教材、9マスの並走は、研修・教材の企画制作と、AI アシスタントのソフトウェアの企画開発として、定款に掲げる予定です。自社で整えたソフトウェア・データ・教材などの知的財産を管理し、分かりやすい条件で使っていただけるようにする仕事です。詳細は、個別にご相談ください。
        </p>
        <p>
          <a className="btn btn-ghost" href="#/why">
            なぜ今、必要なのかを見る
          </a>
        </p>
      </section>
      <ConsultCta title="どの取り組みが合うか、一緒に考えます" />
    </div>
  );
}
