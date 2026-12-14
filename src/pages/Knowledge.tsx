import { useMemo, useState } from "react";
import { FAQS, KNOWLEDGE } from "../content";
import { ConsultCta } from "../components/ConsultCta";
import { SafetyNote, SafetyRef } from "../components/SafetyNote";

function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
}

export function Knowledge() {
  const [query, setQuery] = useState("");
  const needle = normalize(query);
  const cards = useMemo(
    () =>
      KNOWLEDGE.filter((card) => {
        if (!needle) return true;
        return normalize(`${card.title}${card.keywords}${card.body}`).includes(needle);
      }),
    [needle],
  );

  return (
    <div className="page">
      <header className="page-hero wrap">
        <p className="eyebrow">専門用語を、日常のたとえに</p>
        <h1>基礎知識・よくある質問</h1>
        <p className="lead">
          IT が初めての方にも伝わるように、生成 AI、受付窓口、自動遮断防壁（反撃なし）、マンダラの並走を、日常のたとえでまとめています。
        </p>
        <SafetyNote id="scope" />
        <label className="search">
          キーワードで絞り込む
          <input
            data-testid="knowledge-search"
            value={query}
            placeholder="例：受付、防壁、マンダラ、子ども、料金"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="search-count" data-testid="knowledge-count" aria-live="polite">
          {cards.length}件
        </p>
      </header>
      <div className="wrap knowledge-grid">
        {cards.length === 0 ? (
          <p className="empty">一致するカードがありません。言葉を短くしてみてください。</p>
        ) : (
          cards.map((card) => (
            <article key={card.id} className="knowledge-card" data-testid={`knowledge-${card.id}`}>
              <h2>{card.title}</h2>
              {card.status ? <p className="status-pill">{card.status}</p> : null}
              <p>{card.body}</p>
              {card.safety ? <SafetyRef /> : null}
            </article>
          ))
        )}
      </div>
      <section className="wrap faq">
        <h2>よくある質問</h2>
        <p className="faq-hint">質問を押すと、答えが開きます。</p>
        {FAQS.map((item) => (
          <details key={item.q} data-testid="faq-item">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
            {item.safety ? <SafetyRef /> : null}
          </details>
        ))}
      </section>
      <ConsultCta title="ほかに知りたいことは、ご相談ください" />
    </div>
  );
}
