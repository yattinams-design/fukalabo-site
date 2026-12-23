import { OPEN_FOR } from "../content";
import { VOICE_FORM_ENABLED } from "../contact";
import { VoiceFormLink } from "./VoiceFormLink";

/** 迷わず窓口へ進める導線。フォームを主導線にし、メールは会社概要の窓口へ残す。 */
export function ConsultCta({ id, title = "まずは、気軽にご相談ください" }: { id?: string; title?: string }) {
  return (
    <section className="consult-cta no-print" id={id} data-testid="consult-cta">
      <div className="wrap consult-inner">
        <div>
          <h2>{title}</h2>
          <p>
            業務の整理、社内データ連携、1枚図解の勉強会、基礎教育まで、ご相談の内容から一緒に考えます。
            {OPEN_FOR}。
          </p>
        </div>
        <div className="consult-actions">
          {VOICE_FORM_ENABLED ? (
            <VoiceFormLink className="btn btn-primary btn-large" testId="consult-cta-voice" />
          ) : (
            <a className="btn btn-primary btn-large" href="#/contact" data-testid="consult-cta-link">
              相談する
            </a>
          )}
          {VOICE_FORM_ENABLED ? (
            <a className="btn btn-ghost btn-large consult-mail" href="#/contact" data-testid="consult-cta-link">
              メールでのご相談
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
