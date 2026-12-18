export type PageId = "home" | "services" | "studio" | "knowledge" | "diary" | "company" | "workspace" | "works";

/** 図の種類の一覧（正本）。描画・説明・メタ情報は diagrams/registry.tsx の Strategy に一元化。 */
export const DIAGRAM_PATTERNS = ["steps", "guard", "compare", "mandala"] as const;
export type DiagramPattern = (typeof DIAGRAM_PATTERNS)[number];

export function isDiagramPattern(value: unknown): value is DiagramPattern {
  return typeof value === "string" && (DIAGRAM_PATTERNS as readonly string[]).includes(value);
}

export type Point = {
  heading: string;
  text: string;
};

export type Sheet = {
  title: string;
  audience: string;
  conclusion: string;
  pattern: DiagramPattern;
  points: [Point, Point, Point];
  metaphor: string;
  caution: string;
  credit: string;
  cells: [string, string, string, string, string, string, string, string, string];
};

export type RouteState = {
  page: PageId;
  scrollTo?: string;
};
