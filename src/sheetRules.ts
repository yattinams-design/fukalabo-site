import { SAFETY_TRIGGER } from "./content";
import { getDiagramStrategy } from "./diagrams/registry";
import type { Sheet } from "./types";

export function sheetText(target: Sheet): string {
  return [
    target.title,
    target.audience,
    target.conclusion,
    target.metaphor,
    target.caution,
    target.credit,
    ...target.points.flatMap((point) => [point.heading, point.text]),
    ...target.cells,
  ].join("\n");
}

/** 安全に関わる言葉がある、または図の戦略が常に求めるとき、「誤解しないための範囲」を添える。 */
export function needsSafetyNote(target: Sheet): boolean {
  if (getDiagramStrategy(target.pattern).alwaysNeedsSafetyNote) return true;
  return SAFETY_TRIGGER.test(sheetText(target));
}
