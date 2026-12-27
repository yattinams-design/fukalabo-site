import type { ReactNode } from "react";
import { LINE_LABEL, LINE_URL } from "../contact";

/** 公式LINEへの相談入口。新しいタブで開き、初回相談無料の案内とセットで使う。 */
export function LineConsultLink({
  className,
  testId,
  children,
}: {
  className?: string;
  testId?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
    >
      {children ?? LINE_LABEL}
    </a>
  );
}
