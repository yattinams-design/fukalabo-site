import { OPEN_FOR } from "../content";

/** 迷わず「相談する」へ進める導線。メールで受け付けていることを、押す前に示す。 */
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
        <a className="btn btn-primary btn-large" href="#/contact" data-testid="consult-cta-link">
          相談する
        </a>
      </div>
    </section>
  );
}
