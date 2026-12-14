import { isDiagramPattern, type Sheet } from "../types";

function isPoint(value: unknown): value is Sheet["points"][number] {
  if (!value || typeof value !== "object") return false;
  const point = value as { heading?: unknown; text?: unknown };
  return typeof point.heading === "string" && typeof point.text === "string";
}

/** 保存データを信用せず、形と型を一つずつ確かめてから Sheet に戻す。 */
export function parseSheet(value: unknown): Sheet | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<Record<keyof Sheet, unknown>>;
  if (typeof raw.title !== "string") return null;
  if (typeof raw.audience !== "string") return null;
  if (typeof raw.conclusion !== "string") return null;
  if (!isDiagramPattern(raw.pattern)) return null;
  if (!Array.isArray(raw.points) || raw.points.length !== 3 || !raw.points.every(isPoint)) return null;
  if (typeof raw.metaphor !== "string") return null;
  if (typeof raw.caution !== "string") return null;
  if (typeof raw.credit !== "string") return null;
  if (!Array.isArray(raw.cells) || raw.cells.length !== 9 || !raw.cells.every((cell) => typeof cell === "string")) {
    return null;
  }
  const points = raw.points as Sheet["points"];
  return {
    title: raw.title,
    audience: raw.audience,
    conclusion: raw.conclusion,
    pattern: raw.pattern,
    points: [
      { heading: points[0].heading, text: points[0].text },
      { heading: points[1].heading, text: points[1].text },
      { heading: points[2].heading, text: points[2].text },
    ],
    metaphor: raw.metaphor,
    caution: raw.caution,
    credit: raw.credit,
    cells: [...raw.cells] as Sheet["cells"],
  };
}
