import { forwardRef } from "react";
import { PLACE, SCOPE_LINE, STATUS_LINE } from "../content";
import { getDiagramStrategy } from "../diagrams/registry";
import { needsSafetyNote } from "../sheetRules";
import type { Sheet } from "../types";
import { Diagram } from "./Diagrams";
import { SafetyNote } from "./SafetyNote";

export const SheetView = forwardRef<HTMLElement, { sheet: Sheet }>(function SheetView({ sheet }, ref) {
  const safety = needsSafetyNote(sheet);
  const strategy = getDiagramStrategy(sheet.pattern);

  return (
    <article
      ref={ref}
      className={`sheet${safety ? " has-safety" : ""}${strategy.usesCells ? " is-mandala-sheet" : ""}`}
      data-testid="sheet"
      aria-label="1枚資料のプレビュー"
    >
      <p className="sheet-kicker">
        <span>文字少なめ・1枚図解</span>
        <span>{strategy.label}</span>
        <span>{sheet.credit}</span>
      </p>
      <h2 className="sheet-title" data-testid="sheet-title">
        {sheet.title}
      </h2>
      <p className="sheet-audience">{sheet.audience}</p>
      <p className="sheet-conclusion">{sheet.conclusion}</p>
      <div className={`sheet-diagram${strategy.usesCells ? " is-mandala" : ""}`}>
        <Diagram pattern={sheet.pattern} points={sheet.points} cells={sheet.cells} />
        {strategy.caption ? <p className="diagram-caption">{strategy.caption}</p> : null}
      </div>
      <div className="sheet-points">
        {sheet.points.map((point, index) => (
          <section key={index} className="sheet-point">
            <h3>{point.heading}</h3>
            <p>{point.text}</p>
          </section>
        ))}
      </div>
      {sheet.metaphor ? (
        <section className="sheet-box sheet-metaphor">
          <h3>身近なたとえ</h3>
          <p>{sheet.metaphor}</p>
        </section>
      ) : null}
      {sheet.caution ? (
        <section className="sheet-box sheet-caution">
          <h3>注意点・範囲</h3>
          <p>{sheet.caution}</p>
        </section>
      ) : null}
      {safety ? <SafetyNote extra={SCOPE_LINE} /> : null}
      <p className="sheet-foot">
        <span>
          {sheet.credit}・{STATUS_LINE}
        </span>
        <span>{PLACE}</span>
      </p>
    </article>
  );
});
