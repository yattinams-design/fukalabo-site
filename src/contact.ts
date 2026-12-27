/** 公式お問い合わせ窓口（Gmail）。宛先はこの1か所だけで決める。 */
export const CONTACT_EMAIL = "yattinams@gmail.com";

/**
 * 全プロダクト共通の書き込み専用フォーム。
 * URL・表示名・表示 ON/OFF はここだけで決める。社内共有ページやチャット部屋へはつながない。
 */
export const VOICE_FORM_ENABLED = true;
export const VOICE_FORM_LABEL = "ご意見・お問い合わせ";
export const VOICE_FORM_URL = "https://amss-ai-room.amss-team.workers.dev/voice?from=fukalabo";

/** 公式LINE。相談の入口はこの1か所だけで決める。 */
export const LINE_ID = "@341vvwmg";
export const LINE_URL = "https://line.me/R/ti/p/@341vvwmg";
export const LINE_LABEL = "公式LINEで相談する";

export const CONTACT_TOPICS = [
  "身近な業務のAI相談・体験",
  "AIアシスタントのカスタム導入・業務自動化",
  "やさしいAI研修・定着サポート",
  "社内データ連携",
  "その他",
] as const;

export type ContactInput = {
  name: string;
  organization: string;
  topic: string;
  message: string;
};

export const CONTACT_LIMITS = { name: 60, organization: 80, message: 1500 } as const;

/** 制御文字を取り除き、前後の空白を落とす（改行は本文だけ残す）。 */
function clean(value: string, keepLines: boolean): string {
  const stripped = keepLines
    ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    : value.replace(/[\u0000-\u001f\u007f]/g, " ");
  return stripped.trim();
}

export function contactTopic(input: ContactInput): string {
  return (CONTACT_TOPICS as readonly string[]).includes(input.topic) ? input.topic : CONTACT_TOPICS[0];
}

export function contactSubject(input: ContactInput): string {
  return `【株式会社フカラボ】お問い合わせ（${contactTopic(input)}）`;
}

export function contactBody(input: ContactInput): string {
  const name = clean(input.name, false).slice(0, CONTACT_LIMITS.name) || "（未記入）";
  const organization = clean(input.organization, false).slice(0, CONTACT_LIMITS.organization) || "（未記入）";
  const message = clean(input.message, true).slice(0, CONTACT_LIMITS.message) || "（ご相談内容をご記入ください）";
  return [`お名前：${name}`, `会社名・団体名：${organization}`, `ご相談の種類：${contactTopic(input)}`, "", "ご相談内容：", message, ""].join("\r\n");
}

/**
 * メール作成画面を開く mailto: リンク。件名・本文は encodeURIComponent で必ず URL エンコードする。
 * 宛先は定数のみ（入力からは組み立てない）。
 */
export function buildMailto(input: ContactInput): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(contactSubject(input))}&body=${encodeURIComponent(contactBody(input))}`;
}

export type CopyResult = { ok: true; message: string } | { ok: false; message: string };

export const COPY_OK = `メールアドレス（${CONTACT_EMAIL}）をコピーしました。`;
export const COPY_FALLBACK = "コピーできませんでした。上のメールアドレスを長押し（パソコンではドラッグ）して選び、コピーしてください。";

/** コピー。失敗しても例外を投げず、代わりの方法を案内する。 */
export async function copyText(
  text: string,
  deps?: { clipboard?: Pick<Clipboard, "writeText"> | null; fallback?: (text: string) => boolean },
): Promise<CopyResult> {
  const clipboard = deps && "clipboard" in deps ? deps.clipboard : typeof navigator !== "undefined" ? navigator.clipboard : undefined;
  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(text);
      return { ok: true, message: COPY_OK };
    } catch {
      // 下の代わりの方法へ
    }
  }
  const fallback = deps?.fallback ?? legacyCopy;
  try {
    if (fallback(text)) return { ok: true, message: COPY_OK };
  } catch {
    // 案内へ
  }
  return { ok: false, message: COPY_FALLBACK };
}

function legacyCopy(text: string): boolean {
  if (typeof document === "undefined" || typeof document.execCommand !== "function") return false;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } finally {
    area.remove();
  }
  return ok;
}
