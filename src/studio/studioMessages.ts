import type { ClearResult, DraftRepository, LoadResult, SaveResult } from "../repository/draftRepository";

export const CONFIRM = {
  replaceWithPreset: "編集中の内容を、選んだ見本で置き換えます。いまの内容は消えます。よろしいですか？",
  createNew: "編集中の内容を消して、新しい1枚を作ります。よろしいですか？",
  replaceWithDraft: "編集中の内容を、保存した下書きで置き換えます。いまの内容は消えます。よろしいですか？",
  clearDraft: "このブラウザに保存した下書きを消します。消した下書きは元に戻せません。消しますか？",
  leave: "保存していない変更があります。このページを離れると、入力した内容は消えます。離れますか？",
} as const;

export function formatSavedAt(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function saveMessage(result: SaveResult): string {
  if (result.ok) {
    return `このブラウザの中に下書きを保存しました（${formatSavedAt(result.savedAt)}）。ほかの端末やサーバーには送っていません。`;
  }
  switch (result.reason) {
    case "quota":
      return "保存できませんでした。ブラウザの保存容量がいっぱいです。印刷／PDF保存か、HTML・Markdown でのダウンロードで残してください。";
    case "unavailable":
      return "保存できませんでした。このブラウザでは保存が使えない設定です（プライベートモードなど）。HTML・Markdown でのダウンロードで残してください。";
    case "too-large":
      return "保存できませんでした。内容が大きすぎます。各欄を短くしてから、もう一度お試しください。";
    default:
      return "保存できませんでした。HTML・Markdown でのダウンロードで残してください。";
  }
}

export function loadFailureMessage(result: Exclude<LoadResult, { kind: "ok" }>): string {
  switch (result.kind) {
    case "empty":
      return "このブラウザには、まだ下書きがありません。";
    case "corrupt":
      return "保存した下書きが壊れていて、読み込めませんでした。必要なら「下書きを消す」で消してから、保存し直してください。";
    case "unsupported-version":
      return "保存した下書きの形式が古いか新しすぎて、読み込めませんでした。";
    case "unavailable":
      return "このブラウザでは保存が使えない設定のため、下書きを読み込めませんでした（プライベートモードなど）。";
  }
}

export function loadSuccessMessage(savedAt: string | null): string {
  const when = formatSavedAt(savedAt);
  return when ? `このブラウザに保存した下書き（${when}）を読み込みました。` : "このブラウザに保存した下書きを読み込みました。";
}

export function clearMessage(result: ClearResult): string {
  if (result.ok) return "このブラウザに保存した下書きを消しました。編集中の内容はそのままです。";
  return result.reason === "unavailable"
    ? "このブラウザでは保存が使えない設定のため、下書きを消せませんでした。"
    : "下書きを消せませんでした。もう一度お試しください。";
}

/** 「消す」は必ず確認してから行う。キャンセルなら何もしない。 */
export function clearDraftCommand(
  repository: DraftRepository,
  confirm: (message: string) => boolean,
): { cleared: boolean; message: string } {
  if (!repository.peek().exists) return { cleared: false, message: "消す下書きはありません。" };
  if (!confirm(CONFIRM.clearDraft)) return { cleared: false, message: "下書きは消していません。" };
  const result = repository.clear();
  return { cleared: result.ok, message: clearMessage(result) };
}
