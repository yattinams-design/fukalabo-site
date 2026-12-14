import sheetCss from "./sheet.css?raw";
import { fileBase, sheetHtmlDocument } from "./export/html";
import { sheetToMarkdown } from "./export/markdown";
import type { Sheet } from "./types";

export { escapeHtml, fileBase } from "./export/html";
export { escapeMarkdown, sheetToMarkdown } from "./export/markdown";

export type ExportResult = { ok: true; message: string } | { ok: false; message: string };
export type ExportContext = { sheet: Sheet; sheetEl: HTMLElement | null };

/** Strategy（GoF）：書き出し形式ごとの手順を同じ形で持ち、画面は id で呼ぶだけにする。 */
export interface SheetExporter {
  readonly id: "html" | "markdown";
  readonly label: string;
  run(context: ExportContext): ExportResult;
}

function triggerDownload(filename: string, blob: Blob): boolean {
  try {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    // すぐに解放すると、ブラウザによってはダウンロードが始まらないため、少し待ってから解放する。
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return true;
  } catch {
    return false;
  }
}

export const htmlExporter: SheetExporter = {
  id: "html",
  label: "HTML でダウンロード",
  run({ sheet, sheetEl }) {
    if (!sheetEl) return { ok: false, message: "プレビューの準備ができていません。少し待ってから、もう一度押してください。" };
    // outerHTML は React がテキストとして描画した DOM（入力は文字参照済み）。タイトルは escapeHtml を通す。
    const html = sheetHtmlDocument(sheetEl.outerHTML, sheet.title, sheetCss);
    const ok = triggerDownload(`${fileBase(sheet.title)}.html`, new Blob([html], { type: "text/html;charset=utf-8" }));
    return ok
      ? { ok: true, message: "HTML ファイルのダウンロードを始めました。インターネットがなくても、ブラウザで開けます。" }
      : { ok: false, message: "HTML ファイルを作れませんでした。印刷／PDF保存をお試しください。" };
  },
};

export const markdownExporter: SheetExporter = {
  id: "markdown",
  label: "Markdown でダウンロード",
  run({ sheet }) {
    const ok = triggerDownload(
      `${fileBase(sheet.title)}.md`,
      new Blob([sheetToMarkdown(sheet)], { type: "text/markdown;charset=utf-8" }),
    );
    return ok
      ? { ok: true, message: "Markdown ファイルのダウンロードを始めました。" }
      : { ok: false, message: "Markdown ファイルを作れませんでした。印刷／PDF保存をお試しください。" };
  },
};

export const EXPORTERS: Readonly<Record<SheetExporter["id"], SheetExporter>> = {
  html: htmlExporter,
  markdown: markdownExporter,
};
