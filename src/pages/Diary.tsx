import { DIARY_ENTRIES, DIARY_INTRO, DIARY_TITLE } from "../diary";
import { ConsultCta } from "../components/ConsultCta";

/** 開発室日誌のページ。一覧（目次）→ 各回の本文、の順で読む。 */
export function Diary() {
  return (
    <div className="page diary-page">
      <header className="diary-hero">
        <div className="wrap">
          <p className="eyebrow light">開発の裏側を、ありのままに</p>
          <h1>{DIARY_TITLE}</h1>
          {DIARY_INTRO.map((text) => (
            <p key={text} className="diary-intro">
              {text}
            </p>
          ))}
        </div>
      </header>

      <nav className="wrap diary-toc" aria-label="日誌の目次">
        <p className="diary-toc-title">今回のお届け（{DIARY_ENTRIES.length}本）</p>
        <ol>
          {DIARY_ENTRIES.map((entry) => (
            <li key={entry.id}>
              <a href={`#/diary/${entry.id}`} data-testid={`diary-toc-${entry.id}`}>
                <span className="diary-number">{entry.number}</span>
                <span>{entry.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="wrap diary-list">
        {DIARY_ENTRIES.map((entry) => (
          <article key={entry.id} id={entry.id} className="diary-entry" data-testid={entry.id} aria-labelledby={`${entry.id}-title`}>
            <p className="diary-meta">
              <span className="diary-number">{entry.number}</span>
              <time dateTime={entry.date.replace(/\./g, "-")}>{entry.date}</time>
            </p>
            <h2 id={`${entry.id}-title`}>{entry.title}</h2>
            <ol className="diary-dialogue">
              {entry.lines.map((line, index) => (
                <li key={index} className="diary-line">
                  <p className="diary-speaker">{line.speaker}</p>
                  <p className="diary-text">「{line.text}」</p>
                </li>
              ))}
            </ol>
            <div className="diary-lesson">
              <p className="diary-lesson-title">きょうのひとこと学び</p>
              <p>{entry.lesson}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="wrap diary-back">
        <a className="btn btn-navy" href="#/diary">
          日誌の先頭へ戻る
        </a>
      </p>

      <ConsultCta title="ものづくりのご相談も、お気軽にどうぞ" />
    </div>
  );
}
