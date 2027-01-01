import { WorkspaceIllust } from "../components/WorkspaceIllust";
import { WorkspaceAiFde } from "../components/AiFde";
import { ConsultCta } from "../components/ConsultCta";
import { GovernanceVision } from "../components/GovernanceVision";

/**
 * 「AI協働ワークスペース」紹介ページ（GB-633 改修版・公開前）
 * 人と複数の AI が同じ部屋で相談し、依頼の管理、お客さま・テスター専用の入口まで一つにつながる仕組みを紹介する。
 * 専用の入口は「招待された方が使う入口がある」ことだけを案内し、部屋の名前・場所・入り方は書かない。
 */
export function Workspace() {
  return (
    <div className="page">
      <header className="page-hero wrap">
        <p className="eyebrow">人と複数の AI が、同じ場所で働く</p>
        <h1>AI協働ワークスペース</h1>
        <p className="ws-plain" data-testid="ws-plain">人とAIが同じ部屋で進める仕事場</p>
        <p className="lead">
          人と複数の AI が同じ部屋で相談し、決まったことをそのまま依頼にして、進み具合を確かめながら、お客さまやテスターの窓口まで一つにつなげる仕組みです。
          いまは開発を進めている段階です。できることは、30分のお試し実演やご相談の場でご覧いただけます。
        </p>
        <p className="ws-status"><span className="mcp-dev-label">開発中（お試し実演できます）</span></p>
      </header>

      <section className="wrap ws-illust-section" aria-labelledby="ws-flow-title">
        <h2 id="ws-flow-title">ひと目でわかる流れ</h2>
        <WorkspaceIllust>
          <WorkspaceAiFde />
        </WorkspaceIllust>
      </section>

      <section className="wrap ws-steps" aria-labelledby="ws-steps-title">
        <h2 id="ws-steps-title">4つの場面でできること</h2>
        <ol className="ws-step-grid">
          <li className="ws-step">
            <p className="ws-step-num" aria-hidden="true">1</p>
            <h3>同じ部屋で相談する</h3>
            <p>人と複数の AI が、一つの部屋で会話します。名前を呼びかけると、その AI が答えます。全員に向けて呼びかけることもできます。</p>
          </li>
          <li className="ws-step">
            <p className="ws-step-num" aria-hidden="true">2</p>
            <h3>発言をそのまま依頼にする</h3>
            <p>会話の中で決まったことは、発言の横のボタンから依頼にできます。担当、期限、優先度、進み具合を決められます。</p>
          </li>
          <li className="ws-step">
            <p className="ws-step-num" aria-hidden="true">3</p>
            <h3>3つの見方で進める</h3>
            <p>依頼は「一覧」「状態ごとの並び」「日程表」で見られます。担当や状態で絞り込め、期限を過ぎた依頼は色で分かります。</p>
          </li>
          <li className="ws-step">
            <p className="ws-step-num" aria-hidden="true">4</p>
            <h3>届ける</h3>
            <p>進めた結果や気づきは、お客さま・テスターの方へ届けられます。招待された方は、ご案内した専用の部屋で、自分の部屋だけを見て意見を書き込めます。うまくいったこと、直したいことの振り返りも同じ部屋で行い、出た改善点は次の依頼にできます。</p>
          </li>
        </ol>
        <p className="bridge-banner">大事なことを決めるのは、いつも人です。AI は調べものや下準備、整理を手伝います。</p>
      </section>

      <section className="wrap gov-section" id="governance" aria-labelledby="gov-title" data-testid="governance-section">
        <p className="eyebrow">取り組みのご紹介</p>
        <h2 id="gov-title"><span className="nw">人とAIが安心して</span><span className="nw">一緒に働く仕組み</span></h2>
        <p className="lead">
          人と複数の AI が一緒に仕事を進めるとき、「だれが責任を持つのか」「どこで止まり、だれが決めるのか」が見えることが大切です。
          フカラボは、AI協働ワークスペースを土台に、責任の所在がひと目で分かるプロジェクトの進め方づくりに取り組んでいます。
        </p>
        <p className="ws-status"><span className="mcp-dev-label">開発中（お試し実演できます）</span></p>
        <GovernanceVision />
      </section>

      <section className="wrap ws-guest" id="guest-entrance" aria-labelledby="ws-guest-title" data-testid="guest-entrance">
        <div className="ws-guest-card">
          <p className="eyebrow">招待された関係者・テスターの方へ</p>
          <h2 id="ws-guest-title"><span className="nw">専用ルームのご案内</span><span className="nw">（招待された方へ）</span></h2>
          <p className="ws-guest-lead" data-testid="guest-lead">
            こちらは招待された方へのご案内です。実際の部屋へは個別にお伝えしたアドレスから入ります。
          </p>
          <p>
            専用ルームでは、招待された方が自分の部屋だけを見て、意見や気づいたことを書き込めます。
          </p>
          <ul className="plain-list">
            <li>部屋のアドレスは、招待のご案内で個別にお伝えしています。</li>
            <li>安全のため、このサイトには部屋のアドレスや入り方を載せていません。</li>
            <li>ご案内が見当たらないときは、招待をお送りした担当者へお問い合わせください。</li>
          </ul>
        </div>
      </section>

      <section className="wrap ws-safe" aria-labelledby="ws-safe-title">
        <h2 id="ws-safe-title">安心して使うための考え方</h2>
        <ul className="plain-list">
          <li>部屋ごとに、見える範囲を分けます。</li>
          <li>大事な判断や公開は、人が確かめてから進めます。</li>
          <li>これから、それぞれの方がお使いの AI も同じ部屋に迎えられる形を目指しています。</li>
        </ul>
      </section>

      <ConsultCta title="AI協働ワークスペースについて、ご相談ください" />
    </div>
  );
}
