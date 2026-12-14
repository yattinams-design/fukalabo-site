import { SAMPLE_BADGE, VOICE_PROMISE, VOICES } from "../content";

export function Voices() {
  return (
    <section className="band voices" id="voices" data-testid="voices-section">
      <div className="wrap">
        <p className="eyebrow">まだ実在の声は掲載していません</p>
        <h2>
          お客さまの声
          <span className="h2-note">{SAMPLE_BADGE}</span>
        </h2>
        <p className="lead">
          並んでいる文章は、今後の掲載を想像したイメージです。実在の発言ではありません。設立準備中のため、あとから実際のご感想へ差し替えるサンプルです。
        </p>
        <p className="promise">{VOICE_PROMISE}</p>
        <div className="voice-grid">
          {VOICES.map((voice) => (
            <article key={voice.id} className="voice-card" data-testid={`voice-${voice.id}`}>
              <p className="sample-badge">{SAMPLE_BADGE}</p>
              <p className="voice-role">{voice.role}</p>
              <h3>{voice.theme}</h3>
              <p className="sample-copy">{voice.text}</p>
              <p className="sample-foot">実在の社名、個人名、発言ではありません。</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
