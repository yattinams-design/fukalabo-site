import { SAFETY_NOTE, SCOPE_LINE, STATUS_LINE } from "../content";
import { getDiagramStrategy } from "../diagrams/registry";
import { needsSafetyNote } from "../sheetRules";
import type { Sheet } from "../types";

/**
 * 利用者の入力を Markdown に入れる前に無害化する。
 * - 改行は空白にまとめ、見出し・箇条書き・表の行を勝手に作らせない。
 * - HTML として解釈される < > & は文字参照へ。
 * - Markdown の記号は \ で打ち消す（リンク・画像・強調・表の区切りを作らせない）。
 */
const MARKDOWN_SPECIAL = /[\\`*_{}[\]()#+\-.!|~=]/g;

export function escapeMarkdown(value: string): string {
  return value
    .replace(/\r\n?|\n/g, " ")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(MARKDOWN_SPECIAL, (char) => `\\${char}`);
}

/** 表のセルは、空のときに表が崩れないよう全角空白を入れる。 */
export function escapeTableCell(value: string): string {
  const escaped = escapeMarkdown(value).trim();
  return escaped || "　";
}

export function sheetToMarkdown(target: Sheet): string {
  const e = escapeMarkdown;
  const strategy = getDiagramStrategy(target.pattern);
  const points = target.points
    .map((point, index) => `${index + 1}. **${e(point.heading)}**　${e(point.text)}`)
    .join("\n");
  const c = target.cells.map(escapeTableCell);
  const cells = strategy.usesCells
    ? `\n## マンダラ（3×3）\n\n| ${c[0]} | ${c[1]} | ${c[2]} |\n| --- | --- | --- |\n| ${c[3]} | ${c[4]} | ${c[5]} |\n| ${c[6]} | ${c[7]} | ${c[8]} |\n`
    : "";
  const safety = needsSafetyNote(target) ? `\n## 誤解しないための範囲\n\n${SAFETY_NOTE}\n\n${SCOPE_LINE}\n` : "";
  return `# ${e(target.title)}

対象: ${e(target.audience)}

## ひとこと結論

${e(target.conclusion)}

## 図解（${strategy.label}）

${points}
${cells}
## 身近なたとえ

${e(target.metaphor)}

## 注意点・範囲

${e(target.caution)}
${safety}
---
${e(target.credit)}／静岡県裾野市／${STATUS_LINE}
`;
}
