import { test } from "node:test";
import assert from "node:assert/strict";
import { DRAFT_KEY, KeyValueDraftRepository, MemoryStore, MAX_DRAFT_CHARS, type KeyValueStore } from "../src/repository/draftRepository";
import { sample } from "./fixtures";

const repoWith = (store: KeyValueStore | null) => new KeyValueDraftRepository(() => store);

test("保存して読み込むと同じ内容に戻る（保存日時つき）", () => {
  const store = new MemoryStore();
  const repo = repoWith(store);
  assert.equal(repo.save(sample(), new Date("2026-12-13T00:00:00Z")).ok, true);
  const loaded = repo.load();
  assert.equal(loaded.kind, "ok");
  if (loaded.kind === "ok") {
    assert.deepEqual(loaded.sheet, sample());
    assert.equal(loaded.savedAt, "2026-12-13T00:00:00.000Z");
  }
});

test("容量超過（QuotaExceededError・コード1014）は例外を投げず quota を返す", () => {
  for (const err of [{ name: "QuotaExceededError" }, { name: "NS_ERROR_DOM_QUOTA_REACHED", code: 1014 }]) {
    const store = new MemoryStore();
    store.setItem = () => {
      throw Object.assign(new Error("full"), err);
    };
    assert.deepEqual(repoWith(store).save(sample()), { ok: false, reason: "quota" });
  }
});

test("localStorage の参照自体が例外（プライベートモード等）でも止まらない", () => {
  const repo = new KeyValueDraftRepository(() => {
    throw Object.assign(new Error("denied"), { name: "SecurityError" });
  });
  assert.deepEqual(repo.save(sample()), { ok: false, reason: "unavailable" });
  assert.deepEqual(repo.load(), { kind: "unavailable" });
  assert.deepEqual(repo.clear(), { ok: false, reason: "unavailable" });
  assert.deepEqual(repo.peek(), { exists: false });
  assert.deepEqual(repoWith(null).save(sample()), { ok: false, reason: "unavailable" });
});

test("getItem が例外でも unavailable を返す", () => {
  const store = new MemoryStore();
  store.getItem = () => {
    throw new Error("x");
  };
  assert.deepEqual(repoWith(store).load(), { kind: "unavailable" });
});

test("未保存・破損・形式違いを区別する", () => {
  const store = new MemoryStore();
  const repo = repoWith(store);
  assert.deepEqual(repo.load(), { kind: "empty" });
  store.setItem(DRAFT_KEY, "{not json");
  assert.deepEqual(repo.load(), { kind: "corrupt" });
  store.setItem(DRAFT_KEY, JSON.stringify({ version: 99, sheet: sample() }));
  assert.deepEqual(repo.load(), { kind: "unsupported-version" });
  store.setItem(DRAFT_KEY, JSON.stringify({ sheet: sample() }));
  assert.deepEqual(repo.load(), { kind: "corrupt" });
  store.setItem(DRAFT_KEY, JSON.stringify({ version: 1, sheet: { ...sample(), pattern: "evil" } }));
  assert.deepEqual(repo.load(), { kind: "corrupt" });
  store.setItem(DRAFT_KEY, JSON.stringify({ version: 1, sheet: { ...sample(), cells: [1, 2] } }));
  assert.deepEqual(repo.load(), { kind: "corrupt" });
  store.setItem(DRAFT_KEY, "x".repeat(MAX_DRAFT_CHARS + 1));
  assert.deepEqual(repo.load(), { kind: "corrupt" });
});

test("余計な項目は取り除き、不正な保存日時は null", () => {
  const store = new MemoryStore();
  store.setItem(DRAFT_KEY, JSON.stringify({ version: 1, savedAt: "bad", sheet: { ...sample(), extra: "<script>" } }));
  const loaded = repoWith(store).load();
  assert.equal(loaded.kind, "ok");
  if (loaded.kind === "ok") {
    assert.equal("extra" in loaded.sheet, false);
    assert.equal(loaded.savedAt, null);
  }
});

test("大きすぎる内容は保存しない（too-large）", () => {
  const big = sample();
  big.caution = "あ".repeat(MAX_DRAFT_CHARS);
  assert.deepEqual(repoWith(new MemoryStore()).save(big), { ok: false, reason: "too-large" });
});

test("clear で消え、peek で有無が分かる", () => {
  const repo = repoWith(new MemoryStore());
  assert.deepEqual(repo.peek(), { exists: false });
  repo.save(sample());
  assert.equal(repo.peek().exists, true);
  assert.deepEqual(repo.clear(), { ok: true });
  assert.deepEqual(repo.peek(), { exists: false });
});
