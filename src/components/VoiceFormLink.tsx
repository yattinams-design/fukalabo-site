import type { ReactNode } from "react";
import { VOICE_FORM_ENABLED, VOICE_FORM_LABEL, VOICE_FORM_URL } from "../contact";

/** 書き込み専用フォームへの外部リンク。表示 OFF のときは何も出さない。 */
export function VoiceFormLink({
  className,
  testId,
  children,
}: {
  className?: string;
  testId?: string;
  children?: ReactNode;
}) {
  if (!VOICE_FORM_ENABLED) return null;
  return (
    <a
      className={className}
      href={VOICE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
    >
      {children ?? VOICE_FORM_LABEL}
    </a>
  );
}
