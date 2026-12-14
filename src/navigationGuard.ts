/** 編集中に別ページへ移るときの確認。画面（Studio）が登録し、ルーター（App）が問い合わせる。 */
export type LeaveGuard = () => boolean;

let current: LeaveGuard | null = null;

export function setLeaveGuard(guard: LeaveGuard): () => void {
  current = guard;
  return () => {
    if (current === guard) current = null;
  };
}

export function canLeave(): boolean {
  return current ? current() : true;
}
