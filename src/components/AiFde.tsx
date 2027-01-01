/**
 * AI FDE のご案内。表示 ON/OFF・文言・リンク先はこの設定だけで決める。
 * 部屋の名前・場所・入り方は書かない。
 */
export const AI_FDE = {
  enabled: true,
  sectionId: "ai-fde",
  href: "#/services/ai-fde",
  label: "4 届ける｜AI FDE のご案内",
  notice: "AI FDE のお客さまには、このワークスペースの専用の部屋をお渡しします",
  linkLabel: "AI FDE の説明を見る",
  title: "AI FDE とは",
  eyebrow: "お客さまの仕事に合わせて AI を取り入れる",
  lead: "AI FDE は、お客さまの仕事や困りごとをうかがい、AI を仕事に取り入れるところから、使い始めた後の改善までをお手伝いする取り組みです。",
  steps: [
    { title: "話をうかがう", text: "日々の仕事と困りごとをうかがい、AI が手伝えるところを一緒に見つけます。" },
    { title: "提案して試す", text: "取り入れ方をご提案し、見本データを使って試しの仕組みを確かめます。" },
    { title: "使いながら改善する", text: "使い始めた後も、お客さまの気づきをもとに見直します。大事なことを決めるのは、いつも人です。" },
  ],
  room: "AI FDE のお客さまには、AI協働ワークスペースの専用の部屋をお渡しします。AI協働ワークスペースは、いまは開発を進めている段階です。",
  backHref: "#/workspace",
  backLabel: "AI協働ワークスペースを見る",
  contactHref: "#/contact",
  contactLabel: "相談・お問い合わせを見る",
};

export function WorkspaceAiFde() {
  if (!AI_FDE.enabled) return null;
  return (
    <aside className="ws-fde" aria-label={AI_FDE.label} data-testid="ws-ai-fde">
      <p className="ws-fde-label">{AI_FDE.label}</p>
      <p className="ws-fde-notice">{AI_FDE.notice}</p>
      <a className="btn btn-navy ws-fde-link" href={AI_FDE.href} data-testid="ws-ai-fde-link">{AI_FDE.linkLabel}</a>
    </aside>
  );
}

export function AiFdeDescription() {
  if (!AI_FDE.enabled) return null;
  return (
    <section className="wrap ws-services ai-fde-description" id={AI_FDE.sectionId} aria-labelledby="ai-fde-title" data-testid="ai-fde-description">
      <div className="ws-services-card">
        <p className="eyebrow">{AI_FDE.eyebrow}</p>
        <h2 id="ai-fde-title">{AI_FDE.title}</h2>
        <p>{AI_FDE.lead}</p>
        <ol className="ai-fde-steps">
          {AI_FDE.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p>{AI_FDE.room}</p>
        <div className="mcp-next-actions">
          <a className="btn btn-navy mcp-btn" href={AI_FDE.contactHref}>{AI_FDE.contactLabel}</a>
          <a className="btn btn-ghost mcp-btn" href={AI_FDE.backHref}>{AI_FDE.backLabel}</a>
        </div>
      </div>
    </section>
  );
}
