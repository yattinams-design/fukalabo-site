import { test } from "node:test";
import assert from "node:assert/strict";
import { KeyValueDraftRepository, MemoryStore } from "../src/repository/draftRepository";
import { clearDraftCommand, CONFIRM, loadFailureMessage, saveMessage } from "../src/studio/studioMessages";
import { sample } from "./fixtures";

const fresh = () => {
  const store = new MemoryStore();
  return new KeyValueDraftRepository(() => store);
};

test("下書きを消す：キャンセルなら消えない", () => {
  const repo = fresh();
  repo.save(sample());
  const asked: string[] = [];
  const r = clearDraftCommand(repo, (m) => (asked.push(m), false));
  assert.deepEqual(asked, [CONFIRM.clearDraft]);
  assert.equal(r.cleared, false);
  assert.equal(repo.peek().exists, true);
});

test("下書きを消す：OK なら消える", () => {
  const repo = fresh();
  repo.save(sample());
  assert.equal(clearDraftCommand(repo, () => true).cleared, true);
  assert.equal(repo.peek().exists, false);
});

test("下書きが無いときは確認を出さない", () => {
  let asked = 0;
  const r = clearDraftCommand(fresh(), () => (asked++, true));
  assert.equal(asked, 0);
  assert.equal(r.cleared, false);
});

test("確認文は「元に戻せない」「消えます」を書く", () => {
  assert.ok(CONFIRM.clearDraft.includes("元に戻せません"));
  assert.ok(CONFIRM.leave.includes("消えます"));
});

test("保存失敗の知らせは理由ごとに違う", () => {
  const msgs = (["quota", "unavailable", "too-large", "unknown"] as const).map((reason) => saveMessage({ ok: false, reason }));
  assert.equal(new Set(msgs).size, 4);
  assert.ok(msgs[0].includes("容量"));
  assert.ok(msgs[1].includes("プライベートモード"));
  assert.notEqual(loadFailureMessage({ kind: "empty" }), loadFailureMessage({ kind: "corrupt" }));
});
