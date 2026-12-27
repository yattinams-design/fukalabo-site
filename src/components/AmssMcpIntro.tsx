import { PRICE } from "../content";
import { LineConsultLink } from "./LineConsultLink";
import { McpBeforeAfterIllust } from "./McpBeforeAfterIllust";

/**
 * 「Amss MCPとは」紹介（事業内容ページ）
 * 置き場所：事業内容ページの取り組み一覧の下、「定款に掲げる予定の三つの柱」の上。
 * 文言の出どころ：やさしい解説・基礎知識集、お客さま向け7ページ資料（Before/After）、
 * 対比図 amss-before-after-v1、v0.8.0-rc.1 導入説明書、現行サイトの状態表示。
 */
export function AmssMcpIntro() {
  return (
    <section className="wrap mcp-intro" id="amss-mcp-about" aria-labelledby="amss-mcp-about-title" data-testid="amss-mcp-intro">
      <div className="mcp-intro-card">
        <p className="eyebrow">はじめての方へ</p>
        <h2 id="amss-mcp-about-title">Amss MCPとは</h2>
        <p className="mcp-proto-note"><a className="mcp-demo-link" href="#/services/trial" data-testid="amss-mcp-demo-jump" onClick={(e) => { const t = document.getElementById("amss-mcp-next"); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); } }}>お試し実演でご確認いただけます。</a></p>
        <p className="mcp-intro-core">
          <span className="mcp-keep">AI が勝手に</span><span className="mcp-keep">動かないよう、</span><strong className="mcp-keep">許可した仕事だけ</strong><span className="mcp-keep">を、</span><strong className="mcp-keep">記録つき</strong><span className="mcp-keep">でやらせる</span><span className="mcp-keep">仕組みです。</span>
        </p>

        <h3 className="mcp-intro-sub">そもそも MCP とは？</h3>
        <p>
          MCP とは、AI と社内の資料をつなぐ「受付窓口」のことです。
          図書館や役所の受付のように、誰が・いつ・何を頼んだかを受け付けて記録し、許されていない頼みは断ります。
          Amss MCP は、この受付窓口に「大事なことは人が決める」という決まりを組み込んだ、株式会社フカラボの仕組みです。
        </p>

        <h3 className="mcp-intro-sub">使う前と、使ったあと</h3>
        <McpBeforeAfterIllust />
        <h3 className="mcp-intro-sub">安心のための三つのしくみ</h3>
        <ol className="mcp-points">
          <li>
            <p className="mcp-point-title"><span className="mcp-num">1</span>許可制</p>
            <p>
              資料を外に見せる操作は、AI が自分では決められません。AI は「承認待ち」に並べるだけで、担当者が手元で許可したときだけ進みます。登録した資料は、最初はすべて、登録した人だけが見られる状態です。
            </p>
            <p className="mcp-status"><span>提供中</span></p>
          </li>
          <li>
            <p className="mcp-point-title"><span className="mcp-num">2</span>書き換えると分かる記録</p>
            <p>
              誰が・いつ・何をしたか、許可したか断ったかが記録帳に残ります。記録には前の行とつながる「封印」がついていて、あとから 1 文字でも書き換えられると、検査で分かります。
            </p>
            <p className="mcp-status"><span>提供中</span></p>
          </li>
          <li>
            <p className="mcp-point-title"><span className="mcp-num">3</span>許されていない頼みは断る</p>
            <p>
              許されていない頼みや、AI が自分で承認しようとする操作は、その場で断ります。断ったことも記録に残ります。
            </p>
            <p className="mcp-status"><span>提供中</span></p>
          </li>
        </ol>
        <p className="mcp-dev-note"><span className="mcp-dev-label">標準搭載（提供中）</span>怪しい動きを自動で止める仕組み（自動ブレーキ）は、標準搭載（提供中）です。</p>

        <ul className="mcp-honest">
          <li>書き換えると分かる記録は、書き換えに気づく（検知する）仕組みです。書き換え自体を物理的に防ぐものではありません。</li>
          <li>守る対象は、受付窓口を通る操作です。AI本体やほかのソフトの設定は、お客さまの運用とあわせて整えます。</li>
          <li>渡した内容をAIの学習に使うかどうかは、お使いのAIの設定や契約で決まります。Amss MCPは、AIに渡す資料を必要な分だけに絞ります。</li>
        </ul>
        <aside className="safety-note" data-testid="safety-note">
          <p className="safety-label">誤解しないための範囲</p>
          <p className="safety-body">確かめるのは、受付窓口を通る操作についてです。窓口自身が社外と通信しないよう設計しています。AI 本体やほかのソフトの社外通信は、お客さま側の設定・運用ルール次第（MCP の外）です。</p>
          <p className="safety-extra">専用受付窓口（Amss MCP）の本体は提供中です。書き換えると分かる記録を備えています。怪しい動きを自動で止める仕組みの自動ブレーキとおとり検知は、標準搭載（提供中）です。</p>
        </aside>

        <h3 className="mcp-intro-sub">最新版（0.8.1）で新しく加わったしくみ</h3>
        <p>お客さまにお渡しする最新版では、安心して使い始め、あとから確かめられるしくみを加えました。</p>
        <ul className="mcp-v081" data-testid="mcp-v081">
          <li>
            <p className="mcp-point-title">使い始める前の自己診断</p>
            <p>導入したパソコンで、守りが正しく働くかを、外部と通信せずにまとめて確かめられます。結果は「合格」「不合格」で日本語で表示されます。</p>
          </li>
          <li>
            <p className="mcp-point-title">記録の控えと見比べる印</p>
            <p>記録帳の写しと検査の結果を、ひとまとめにして書き出せます。それとは別の場所に「見比べる印」を控えておき、あとで見比べると、記録が書き換えられていないかを確かめられます。</p>
          </li>
          <li>
            <p className="mcp-point-title">導入前の試運転</p>
            <p>本番と同じ検知を、止めずに記録だけする試運転ができます。どんな動きが検知されるかを、仕事を止めずに確かめられます。最初の設定は、これまでどおり止める動きです。</p>
          </li>
          <li>
            <p className="mcp-point-title">書き込む前の状態へ戻す</p>
            <p>受付窓口が管理しているデータは、持ち主の方が鍵を使って、書き込む前の状態へ戻せます。AI からは戻せない作りです。</p>
          </li>
        </ul>
        <p className="mcp-note">書き出した記録の控えと見比べる印は、書き換えに気づく（検知する）ためのものです。電子署名は、まだ付いていません。</p>

        <div className="mcp-next" id="amss-mcp-next">
          <h3 className="mcp-intro-sub">次の一歩</h3>
          <p>
            30 分のお試し実演で、記録を 1 文字書き換えると検査で分かる様子を、目の前でご覧いただけます。料金は{PRICE}。
          </p>
          <div className="mcp-next-actions">
            <LineConsultLink className="btn btn-navy mcp-btn" testId="amss-mcp-contact">公式LINEで相談する</LineConsultLink>
            <a className="btn btn-ghost mcp-btn" href="#/services/trial" data-testid="amss-mcp-trial">30分お試し実演について見る</a>
          </div>
        </div>
      </div>
    </section>
  );
}
