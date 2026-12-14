import type { Sheet } from "../types";
import { parseSheet } from "./sheetSchema";

/**
 * Repository：下書きの保存先を抽象化する。画面は保存先（localStorage・メモリ）を知らない。
 * localStorage の例外（容量超過・プライベートモード・無効化）はここで受け止め、結果の型で返す。
 */
export const DRAFT_KEY = "fukalabo.sheet.v1";
export const DRAFT_VERSION = 1;
/** 1件の上限（文字数）。入力欄の上限合計より十分大きく、異常に大きいデータは保存しない。 */
export const MAX_DRAFT_CHARS = 20_000;

export type SaveFailure = "quota" | "unavailable" | "too-large" | "unknown";
export type SaveResult = { ok: true; savedAt: string } | { ok: false; reason: SaveFailure };
export type LoadResult =
  | { kind: "ok"; sheet: Sheet; savedAt: string | null }
  | { kind: "empty" }
  | { kind: "corrupt" }
  | { kind: "unsupported-version" }
  | { kind: "unavailable" };
export type ClearResult = { ok: true } | { ok: false; reason: "unavailable" | "unknown" };
export type PeekResult = { exists: true; savedAt: string | null } | { exists: false };

export interface DraftRepository {
  save(sheet: Sheet, now?: Date): SaveResult;
  load(): LoadResult;
  clear(): ClearResult;
  peek(): PeekResult;
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function classifyStorageError(error: unknown): SaveFailure {
  if (error && typeof error === "object") {
    const { name, code } = error as { name?: unknown; code?: unknown };
    if (name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED" || code === 22 || code === 1014) {
      return "quota";
    }
    if (name === "SecurityError" || name === "InvalidAccessError") return "unavailable";
  }
  return "unknown";
}

export class KeyValueDraftRepository implements DraftRepository {
  constructor(
    private readonly storeProvider: () => KeyValueStore | null,
    private readonly key: string = DRAFT_KEY,
  ) {}

  private store(): KeyValueStore | null {
    try {
      return this.storeProvider();
    } catch {
      return null;
    }
  }

  save(sheet: Sheet, now: Date = new Date()): SaveResult {
    const store = this.store();
    if (!store) return { ok: false, reason: "unavailable" };
    const savedAt = now.toISOString();
    const body = JSON.stringify({ version: DRAFT_VERSION, savedAt, sheet });
    if (body.length > MAX_DRAFT_CHARS) return { ok: false, reason: "too-large" };
    try {
      store.setItem(this.key, body);
      return { ok: true, savedAt };
    } catch (error) {
      return { ok: false, reason: classifyStorageError(error) };
    }
  }

  load(): LoadResult {
    const store = this.store();
    if (!store) return { kind: "unavailable" };
    let raw: string | null;
    try {
      raw = store.getItem(this.key);
    } catch {
      return { kind: "unavailable" };
    }
    if (!raw) return { kind: "empty" };
    if (raw.length > MAX_DRAFT_CHARS) return { kind: "corrupt" };
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { kind: "corrupt" };
    }
    if (!parsed || typeof parsed !== "object") return { kind: "corrupt" };
    const envelope = parsed as { version?: unknown; savedAt?: unknown; sheet?: unknown };
    if (envelope.version !== DRAFT_VERSION) {
      return typeof envelope.version === "number" ? { kind: "unsupported-version" } : { kind: "corrupt" };
    }
    const sheet = parseSheet(envelope.sheet);
    if (!sheet) return { kind: "corrupt" };
    const savedAt = typeof envelope.savedAt === "string" && !Number.isNaN(Date.parse(envelope.savedAt)) ? envelope.savedAt : null;
    return { kind: "ok", sheet, savedAt };
  }

  clear(): ClearResult {
    const store = this.store();
    if (!store) return { ok: false, reason: "unavailable" };
    try {
      store.removeItem(this.key);
      return { ok: true };
    } catch (error) {
      return { ok: false, reason: classifyStorageError(error) === "unavailable" ? "unavailable" : "unknown" };
    }
  }

  peek(): PeekResult {
    const result = this.load();
    if (result.kind === "ok") return { exists: true, savedAt: result.savedAt };
    if (result.kind === "corrupt" || result.kind === "unsupported-version") return { exists: true, savedAt: null };
    return { exists: false };
  }
}

/** テストと、ブラウザ保存が使えない環境の代わりに使う、メモリだけの保存先。 */
export class MemoryStore implements KeyValueStore {
  private readonly map = new Map<string, string>();
  getItem(key: string) {
    return this.map.has(key) ? (this.map.get(key) as string) : null;
  }
  setItem(key: string, value: string) {
    this.map.set(key, value);
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
}

export function browserStore(): KeyValueStore | null {
  if (typeof window === "undefined") return null;
  // プライベートモードなどでは、localStorage を参照しただけで例外になることがある。
  return window.localStorage;
}

export const browserDraftRepository: DraftRepository = new KeyValueDraftRepository(browserStore);
