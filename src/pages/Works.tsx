import { VOICE_FORM_ENABLED, VOICE_FORM_URL } from "../contact";
import { ConsultCta } from "../components/ConsultCta";
import { RAKU9_LEAD, RAKU9_URL } from "../content";
import { Tenki9Intro, TENKI9_LEAD } from "../components/Tenki9Intro";

/**
 * 「つくったもの」ページ（GB-633 改修版・公開前）
 * 公開している成果物・お試しできるもの・招待された方向けの取り組みを、一つの玄関にまとめる。
 * 静的ページ（/web-amss/・/samurai-path/）は Cloudflare 版にだけあるため、リンクは相対パス（./）にする。
 */
type Work = {
  id: string;
  kind: string;
  title: string;
  text: string;
  href: string;
  label: string;
  note?: string;
  external?: boolean;
};

const PUBLIC_WORKS: readonly Work[] = [
  {
    id: "web-amss",
    kind: "アプリを入れずに使える",
    title: "Web版 Amss",
    text: "メモ・献立・やること・時計・日記など、くらしの道具をまとめた Web 版です。iPhone・Android・パソコンの、どのブラウザでもそのまま使えます。",
    href: "./web-amss/",
    label: "Web版 Amss を見る",
    note: "お試し版です。",
  },
  {
    id: "samurai",
    kind: "続ける力を育てる仕組み",
    title: "侍の道",
    text: "自分の人生が、そのままRPGになる。現実でがんばった分だけ、スマホの中の侍が育つ。そんな仕組みを考えています。",
    href: "./samurai-path/",
    label: "侍の道を見る",
    note: "構想段階のアイデアです。",
  },
  {
    id: "raku-9masu",
    kind: "目標と毎日を整える自己管理アプリ",
    title: "らくらく9マス",
    text: RAKU9_LEAD,
    href: RAKU9_URL,
    label: "らくらく9マスを開く",
    note: "お試し版です。別のサイトで開きます。AI は使わず、書いた内容はお使いのブラウザの中だけに残ります。",
    external: true,
  },
  {
    id: "studio",
    kind: "このサイトで試せる",
    title: "1枚図解・資料作成スタジオ",
    text: "文字を少なく、図を大きく。勉強会や説明に使う1枚を、ブラウザの中だけで作れます。入力した内容はサーバーへ送りません。",
    href: "#/studio",
    label: "スタジオを開く",
  },
  {
    id: "diary",
    kind: "ものづくりの裏側",
    title: "きょうのフカラボ開発室（AIチーム日誌）",
    text: "人とAIチームが毎日やり取りしながら、アプリや仕組みを少しずつ磨いています。開発室のものづくりの裏側をお届けします。",
    href: "#/diary",
    label: "開発室日誌を読む",
  },
];

const FEATURED_WORKS = [
  {
    id: "harness-estimate",
    title: "ハーネス設計・見積もりシステム",
    text: "図面から見積もりまでを自動化します。",
    note: "デモはお問い合わせからご案内します",
  },
  {
    id: "interpreter",
    title: "AI同時通訳アプリ",
    text: "英語の会議をAIが通訳します。",
    note: "デモはお問い合わせからご案内します",
  },
  {
    id: "bath-cleaning",
    title: "お風呂写真から掃除方法を返すLINEボット（準備中）",
    text: "お風呂の写真を送ると、掃除方法を返すLINEのサービスです。",
    note: "",
  },
] as const;

export function Works() {
  return (
    <div className="page">
      <header className="page-hero wrap">
        <p className="eyebrow">フカラボのつくったもの</p>
        <h1><span className="nw">つくったもの・</span><span className="nw">お試しできるもの</span></h1>
        <p className="lead">
          フカラボがつくったアプリや仕組み、このサイトでお試しいただける道具を、ここにまとめました。気になるものからご覧ください。
        </p>
        <p className="section-link">
          <a className="btn btn-navy" href="./showcase/" data-testid="works-showcase-link">目的から探す：実績・成果物のご案内</a>
        </p>
      </header>

      <section className="wrap works-block" aria-labelledby="works-featured-title">
        <h2 id="works-featured-title">おすすめのサービス</h2>
        <div className="works-grid">
          {FEATURED_WORKS.map((work) => (
            <article key={work.id} className="works-card" data-testid={"works-" + work.id}>
              <h3>{work.title}</h3>
              <p>{work.text}</p>
              {work.id === "harness-estimate" ? (
                <>
                  <a className="btn works-btn works-btn-outline" href="https://harness-sample.apps.grok.bot" target="_blank" rel="noopener noreferrer">デモを開く（見本データ）</a>
                  {VOICE_FORM_ENABLED ? <p className="works-note"><a href={VOICE_FORM_URL} target="_blank" rel="noopener noreferrer">お問い合わせ</a></p> : null}
                </>
              ) : work.note ? <p className="works-note">{VOICE_FORM_ENABLED ? <a href={VOICE_FORM_URL} target="_blank" rel="noopener noreferrer">{work.note}</a> : work.note}</p> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap works-block" aria-labelledby="works-public-title">
        <h2 id="works-public-title">どなたでもご覧いただけるもの</h2>
        <div className="works-grid">
          {PUBLIC_WORKS.map((work) => (
            <article key={work.id} className="works-card" data-testid={"works-" + work.id}>
              <p className="index">{work.kind}</p>
              <h3>{work.title}</h3>
              <p>{work.text}</p>
              {work.note ? <p className="works-note">{work.note}</p> : null}
              <a className="btn works-btn works-btn-outline" href={work.href} {...(work.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{work.label}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap works-block" aria-labelledby="works-dev-title">
        <h2 id="works-dev-title">開発を進めているもの</h2>
        <article className="works-feature works-tenki9" id="tenki9" data-testid="works-tenki9">
          <div>
            <p className="index">業界の変化を、天気予報のようにひと目で</p>
            <h3>Tenki9（テンキナイン）</h3>
            <p>{TENKI9_LEAD}</p>
            <p className="works-note"><span className="mcp-dev-label">MVP開発中</span></p>
          </div>
        </article>
        <Tenki9Intro />
        <article className="works-feature" data-testid="works-workspace">
          <div>
            <p className="index">人と複数の AI が、同じ場所で働く</p>
            <h3>AI協働ワークスペース</h3>
            <p className="ws-plain">人とAIが同じ部屋で進める仕事場</p>
            <p>人と複数の AI が同じ部屋で相談し、決まったことを依頼にして、一覧・状態ごとの並び・日程表で進められる仕組みです。</p>
            <p className="works-note"><span className="mcp-dev-label">開発中（お試し実演できます）</span></p>
          </div>
          <a className="btn works-btn works-btn-outline" href="#/workspace">AI協働ワークスペースを見る</a>
        </article>
      </section>

      <section className="wrap works-block" aria-labelledby="works-guest-title">
        <h2 id="works-guest-title">専用ルームのご案内（招待された方へ）</h2>
        <article className="works-feature works-guest" data-testid="works-guest">
          <div>
            <h3>こちらは招待された方へのご案内です</h3>
            <p>実際の部屋や試作版へは、個別にお伝えしたアドレスから入ります。安全のため、このサイトにはそのアドレスや入り方を載せていません。</p>
          </div>
          <a className="btn btn-ghost works-btn" href="#/workspace/guest">専用ルームのご案内を見る</a>
        </article>
      </section>

      <ConsultCta title="つくったものについて、気になることがあればご相談ください" />
    </div>
  );
}
