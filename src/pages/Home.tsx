import {
  CATCH,
  COMPANY,
  FIRST_CONSULT,
  MANDALA_BRIDGE,
  MANDALA_SCENES,
  MENUS,
  PLACE,
  PRICE,
  RAKU9_LEAD,
  RAKU9_URL,
  OPEN_FOR,
  SCOPE_LINE,
  STATUS,
  TAGLINE,
  WHY_NOW,
} from "../content";
import { ConsultCta } from "../components/ConsultCta";
import { LineConsultLink } from "../components/LineConsultLink";
import { VoiceFormLink } from "../components/VoiceFormLink";
import { LINE_ID, VOICE_FORM_ENABLED } from "../contact";
import { SafetyNote } from "../components/SafetyNote";
import { Voices } from "../components/Voices";
import { WorkspaceIllust } from "../components/WorkspaceIllust";
import { GovernanceVision } from "../components/GovernanceVision";
import { Tenki9Intro, TENKI9_LEAD } from "../components/Tenki9Intro";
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
              <LineConsultLink className="btn btn-primary btn-large" testId="hero-line">
                公式LINEで相談する
              </LineConsultLink>
              {VOICE_FORM_ENABLED ? (
                <VoiceFormLink className="btn btn-navy" testId="hero-voice" />
              ) : (
                <a className="btn btn-navy" href="#/contact" data-testid="hero-consult">
                  相談する
                </a>
              )}
              {VOICE_FORM_ENABLED ? (
                <a className="btn btn-ghost" href="#/contact" data-testid="hero-consult">
                  メールでのご相談
                </a>
              ) : (
                <a className="btn btn-ghost" href="#/services">
                  事業内容を見る
                </a>
              )}
              {VOICE_FORM_ENABLED ? (
                <a className="btn btn-ghost" href="#/services">
                  事業内容を見る
                </a>
              ) : null}
              <a className="btn btn-ghost" href="#/studio">
                1枚資料を作ってみる
              </a>
            </div>
            <p className="hero-consult-note">
              {FIRST_CONSULT}。相談の入口は公式LINE（{LINE_ID}）です。
            </p>
            <p className="lead">
              業務の整理から AI 分身の設計、安全な社内データ連携（Amss MCP × 自動遮断防壁（反撃なし））、文字の少ない 1 枚図解、そして小さい子どもから現場の大人までの基礎教育まで、同じ柱として伴走します。
            </p>
            <ul className="chips">
              <li>{OPEN_FOR}</li>
              <li>{PLACE}</li>
              <li>{FIRST_CONSULT}</li>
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
            「{CATCH}」。ご案内する標準メニューは、次の三つです。企業の現場支援と、小さい子どもからの基礎教育も、同じ伴走の形でお渡しします。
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
              <h3>9マスで AI と並走できる仕組み</h3>
              <p>
                目標や課題を、9マスで見えるようにします。真ん中に大切にしたいこと、周りに一歩ずつを置きます。子どもも大人も、AI エージェントと一緒に進めていけます。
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
          <div className="card-grid menu-grid">
            {MENUS.map((menu) => (
              <a key={menu.id} className="service-card" href={`#/services/${menu.id}`}>
                <p className="index">{menu.index}</p>
                <h3>{menu.title}</h3>
                <p className="menu-audience">{menu.audience}</p>
                <p>{menu.lead}</p>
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

      <section className="band ws-home" id="workspace-home" aria-labelledby="ws-home-title" data-testid="workspace-home">
        <div className="wrap">
          <p className="eyebrow">人と複数の AI が、同じ場所で働く</p>
          <h2 id="ws-home-title">AI協働ワークスペース</h2>
          <p className="ws-plain">人とAIが同じ部屋で進める仕事場</p>
          <p className="lead">
            人と複数の AI が同じ部屋で相談し、決まったことをそのまま依頼にして、一覧・状態ごとの並び・日程表で進み具合を確かめられます。お客さまやテスターの窓口まで、一つの流れでつながります。
          </p>
          <p className="ws-status"><span className="mcp-dev-label">開発中（お試し実演できます）</span></p>
          <WorkspaceIllust />
          <p className="section-link ws-home-actions">
            <a className="btn btn-navy" href="#/workspace" data-testid="workspace-home-link">AI協働ワークスペースを見る</a>
            <a className="btn btn-ghost" href="#/workspace/guest" data-testid="workspace-home-guest">専用ルームのご案内（招待された方へ）</a>
          </p>
        </div>
      </section>

      <section className="band gov-home" id="governance-home" aria-labelledby="gov-home-title" data-testid="governance-home">
        <div className="wrap">
          <p className="eyebrow">取り組みのご紹介</p>
          <h2 id="gov-home-title"><span className="nw">人とAIが安心して</span><span className="nw">一緒に働く仕組み</span></h2>
          <p className="lead">
            人と複数の AI が一緒に仕事を進めるとき、「だれが責任を持つのか」「どこで止まり、だれが決めるのか」が見えることが大切です。
            フカラボは、AI協働ワークスペースを土台に、責任の所在がひと目で分かるプロジェクトの進め方づくりに取り組んでいます。
          </p>
          <GovernanceVision />
          <p className="section-link">
            <a className="btn btn-navy" href="#/workspace/governance" data-testid="governance-home-link">この取り組みを詳しく見る</a>
          </p>
        </div>
      </section>

      <section className="band tenki9-home" id="tenki9" aria-labelledby="tenki9-home-title" data-testid="tenki9-home">
        <div className="wrap">
          <p className="eyebrow">新プロダクト</p>
          <h2 id="tenki9-home-title">Tenki9（テンキナイン）</h2>
          <p className="tenki9-plain">業界の変化を、天気予報のようにひと目で</p>
          <p className="lead">{TENKI9_LEAD}</p>
          <p className="ws-status"><span className="mcp-dev-label">MVP開発中</span></p>
          <Tenki9Intro />
          <p className="section-link">
            <a className="btn btn-navy" href="#/works" data-testid="tenki9-home-link">つくったものを見る</a>
          </p>
        </div>
      </section>

      <section className="band works-home" id="works-home" aria-labelledby="works-home-title" data-testid="works-home">
        <div className="wrap">
          <p className="eyebrow">フカラボのつくったもの</p>
          <h2 id="works-home-title"><span className="nw">つくったもの・</span><span className="nw">お試しできるもの</span></h2>
          <div className="works-grid">
            <article className="works-card">
              <p className="index">アプリを入れずに使える</p>
              <h3>Web版 Amss</h3>
              <p>メモ・献立・やること・時計・日記など、くらしの道具をまとめた Web 版です。iPhone・Android・パソコンの、どのブラウザでもそのまま使えます。</p>
              <a className="btn works-btn works-btn-outline" href="./web-amss/">Web版 Amss を見る</a>
            </article>
            <article className="works-card">
              <p className="index">続ける力を育てる仕組み</p>
              <h3>侍の道</h3>
              <p>自分の人生が、そのままRPGになる。現実でがんばった分だけ、スマホの中の侍が育つ。そんな仕組みを考えています。</p>
              <a className="btn works-btn works-btn-outline" href="./samurai-path/">侍の道を見る</a>
            </article>
            <article className="works-card">
              <p className="index">目標と毎日を整える自己管理アプリ</p>
              <h3>らくらく9マス</h3>
              <p>{RAKU9_LEAD}</p>
              <a className="btn works-btn works-btn-outline" href={RAKU9_URL} target="_blank" rel="noopener noreferrer">らくらく9マスを開く</a>
            </article>
            <article className="works-card">
              <p className="index">このサイトで試せる</p>
              <h3>1枚図解・資料作成スタジオ</h3>
              <p>文字を少なく、図を大きく。勉強会や説明に使う1枚を、ブラウザの中だけで作れます。</p>
              <a className="btn works-btn works-btn-outline" href="#/studio">スタジオを開く</a>
            </article>
          </div>
          <p className="section-link">
            <a className="btn btn-navy" href="#/works" data-testid="works-home-link">つくったものを一覧で見る</a>
          </p>
        </div>
      </section>

      <Voices />

      <section className="band diary-home" id="diary-home" data-testid="diary-home-section">
        <div className="wrap">
          <div className="diary-home-card">
            <div>
              <p className="eyebrow">開発室から</p>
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
