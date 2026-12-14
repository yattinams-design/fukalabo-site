import { useId } from "react";
import { getDiagramStrategy } from "../diagrams/registry";
import type { DiagramPattern, Point } from "../types";

/** 図の描画は Strategy（diagrams/registry.tsx）へ委ねる。ここでは種類の分岐を持たない。 */
export function Diagram({
  pattern,
  points,
  cells,
}: {
  pattern: DiagramPattern;
  points: readonly Point[];
  cells: readonly string[];
}) {
  const rawId = useId().replace(/:/g, "");
  return getDiagramStrategy(pattern).render({ points, cells, markerId: `arrow-${rawId}` });
}
