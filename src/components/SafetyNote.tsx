import { SAFETY_NOTE } from "../content";

export function SafetyNote({ extra, id }: { extra?: string; id?: string }) {
  return (
    <aside className="safety-note" data-testid="safety-note" id={id}>
      <p className="safety-label">誤解しないための範囲</p>
      <p className="safety-body">{SAFETY_NOTE}</p>
      {extra ? <p className="safety-extra">{extra}</p> : null}
    </aside>
  );
}

/** 同じ注記を何度も並べないための、短い参照。 */
export function SafetyRef() {
  return <p className="scope-ref">※ 範囲は、このページ上部の「誤解しないための範囲」をご覧ください。</p>;
}
