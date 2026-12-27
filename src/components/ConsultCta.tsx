import { FIRST_CONSULT, OPEN_FOR, PRICE } from "../content";
import { LINE_ID } from "../contact";
import { VOICE_FORM_ENABLED } from "../contact";
import { LineConsultLink } from "./LineConsultLink";
import { VoiceFormLink } from "./VoiceFormLink";

/** 相談の入口は公式LINE。ご意見フォームとメールは、会社概要の窓口へ残す。 */
export function ConsultCta({ id, title = "まずは、公式LINEでご相談ください" }: { id?: string; title?: string }) {
  return (
    <section className="consult-cta no-print" id={id} data-testid="consult-cta">
      <div className="wrap consult-inner">
        <div>
          <h2>{title}</h2>
          <p>
            {FIRST_CONSULT}です。入口は公式LINE（{LINE_ID}）です。身近な相談から導入・研修まで、ご予算と規模に合わせて一緒に考えます。
            料金は{PRICE}。{OPEN_FOR}。
          </p>
        </div>
        <div className="consult-actions">
          <LineConsultLink className="btn btn-primary btn-large" testId="consult-cta-line" />
          {VOICE_FORM_ENABLED ? (
            <VoiceFormLink className="btn btn-ghost btn-large consult-mail" testId="consult-cta-voice" />
          ) : null}
          <a className="btn btn-ghost btn-large consult-mail" href="#/contact" data-testid="consult-cta-link">
            メールでのご相談
          </a>
        </div>
      </div>
    </section>
  );
}
