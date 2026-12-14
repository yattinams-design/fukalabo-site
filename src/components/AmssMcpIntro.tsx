import { PRICE, SCOPE_LINE } from "../content";
import { SafetyNote } from "./SafetyNote";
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
        <div className="mcp-before-after">
          <div className="mcp-ba mcp-before">
            <p className="mcp-ba-label">使う前（よくある作りの一例）</p>
            <ul>
              <li>AI が、資料を外に見せる操作まで、そのまま進められることがあります。</li>
              <li>記録がない、または普通のファイルなので、あとから書き換えられても気づきにくいことがあります。</li>
              <li>AI ごとに入口がばらばらで、守り方もそろいにくいことがあります。</li>
            </ul>
          </div>
          <p className="mcp-ba-arrow" aria-hidden="true">→</p>
          <div className="mcp-ba mcp-after">
            <p className="mcp-ba-label">Amss MCP を使ったあと</p>
            <ul>
              <li>AI は「承認待ち」に並べるだけ。外に見せる操作は、担当者が許可したときだけ進みます。</li>
              <li>誰が・いつ・何をしたかが記録に残り、あとから書き換えられても確かめられます。</li>
              <li>どの AI からでも、同じ入口・同じ決まりで動きます。</li>
            </ul>
          </div>
        </div>
        <p className="mcp-note">※「使う前」は、よくある作りの一例です。すべての仕組みがこうだという意味ではありません。</p>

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
            <p className="mcp-point-title"><span className="mcp-num">3</span>怪しい動きは止める</p>
            <p>
              許されていない頼みや、AI が自分で承認しようとする操作は、その場で断ります。断ったことも記録に残ります。
            </p>
            <p className="mcp-status"><span>提供中</span> 許されていない頼みを断る</p>
            <p className="mcp-status">
              <span className="trial">試作検証中</span> 怪しい動きが続いたとき、危ない操作だけを自動で一時停止する自動ブレーキ（自動遮断防壁（反撃なし））
            </p>
          </li>
        </ol>

        <ul className="mcp-honest">
          <li>書き換えると分かる記録は、書き換えに気づく（検知する）仕組みです。書き換え自体を物理的に防ぐものではありません。</li>
          <li>守りの確認は、受付窓口を通る操作についてです。AI 本体やほかのソフトの設定は、お客さま側の設定・運用ルールとあわせて整えます。</li>
        </ul>
        <SafetyNote extra={SCOPE_LINE} />

        <div className="mcp-next">
          <h3 className="mcp-intro-sub">次の一歩</h3>
          <p>
            30 分のお試し実演で、記録を 1 文字書き換えると検査で分かる様子を、目の前でご覧いただけます。料金は{PRICE}。
          </p>
          <div className="mcp-next-actions">
            <a className="btn btn-navy mcp-btn" href="#/contact" data-testid="amss-mcp-contact">お問い合わせ・ご相談はこちら</a>
            <a className="btn btn-ghost mcp-btn" href="#/services/trial" data-testid="amss-mcp-trial">30分お試し実演について見る</a>
          </div>
        </div>
      </div>
    </section>
  );
}
