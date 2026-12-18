import type { ReactElement } from "react";
import { PATTERN_OPTIONS } from "../content";
import { DIAGRAM_PATTERNS, type DiagramPattern } from "../types";
import { CompareDiagram, GuardDiagram, MandalaDiagram, StepsDiagram, type DiagramRenderProps } from "./renderers";

/**
 * Strategy（GoF）：図の種類ごとの「描画・説明・メタ情報」をひとつの戦略オブジェクトにまとめる。
 * 画面（SheetView・Studio）、書き出し（Markdown）、保存（型の検査）は、この表だけを参照する。
 * Record<DiagramPattern, …> なので、種類を足して戦略を書き忘れると型チェックで止まる。
 */
export interface DiagramStrategy {
  readonly id: DiagramPattern;
  readonly label: string;
  readonly hint: string;
  /** 1枚の図の下に出す説明。 */
  readonly caption: string;
  /** 9マス入力欄を使うか。 */
  readonly usesCells: boolean;
  /** 本文に関係なく「誤解しないための範囲」を必ず添えるか。 */
  readonly alwaysNeedsSafetyNote: boolean;
  render(props: DiagramRenderProps): ReactElement;
}

function copyOf(id: DiagramPattern) {
  const option = PATTERN_OPTIONS.find((item) => item.id === id);
  if (!option) throw new Error(`図の文言がありません: ${id}`);
  return option;
}

export const DIAGRAM_STRATEGIES: Readonly<Record<DiagramPattern, DiagramStrategy>> = {
  steps: {
    id: "steps",
    label: copyOf("steps").label,
    hint: copyOf("steps").hint,
    caption: copyOf("steps").hint,
    usesCells: false,
    alwaysNeedsSafetyNote: false,
    render: StepsDiagram,
  },
  guard: {
    id: "guard",
    label: copyOf("guard").label,
    hint: copyOf("guard").hint,
    caption: "社外通信 0 回と封印の検証は提供中です。自動ブレーキとおとり検知は、標準搭載（提供中）です。",
    usesCells: false,
    alwaysNeedsSafetyNote: true,
    render: GuardDiagram,
  },
  compare: {
    id: "compare",
    label: copyOf("compare").label,
    hint: copyOf("compare").hint,
    caption: copyOf("compare").hint,
    usesCells: false,
    alwaysNeedsSafetyNote: false,
    render: CompareDiagram,
  },
  mandala: {
    id: "mandala",
    label: copyOf("mandala").label,
    hint: copyOf("mandala").hint,
    caption: "真ん中が目標です。子どもから新人・管理職・経営層まで、同じ9マスで並走します。",
    usesCells: true,
    alwaysNeedsSafetyNote: false,
    render: MandalaDiagram,
  },
};

export const DIAGRAM_STRATEGY_LIST: readonly DiagramStrategy[] = DIAGRAM_PATTERNS.map((id) => DIAGRAM_STRATEGIES[id]);

export function getDiagramStrategy(pattern: DiagramPattern): DiagramStrategy {
  return DIAGRAM_STRATEGIES[pattern];
}
