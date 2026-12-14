export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function fileBase(title: string): string {
  const base = title
    .replace(/[\\/:*?"<>|\s]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return base || "fukalabo-sheet";
}

/** 書き出した HTML ファイル用の CSP。スクリプトは一切動かさず、外部読込もしない。 */
export const EXPORT_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'";

export function sheetHtmlDocument(sheetMarkup: string, title: string, css: string): string {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="${EXPORT_CSP}" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    ${css}
    @media screen {
      body { margin: 0; background: #e7e1d6; padding: 16px; }
    }
  </style>
</head>
<body>
${sheetMarkup}
</body>
</html>`;
}
