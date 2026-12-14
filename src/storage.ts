/**
 * 互換のための入口。下書きの実体は repository/draftRepository.ts（Repository）にある。
 * 例外は投げず、結果の型で返す。
 */
import { blankSheet } from "./content";
import { browserDraftRepository, type LoadResult, type SaveResult } from "./repository/draftRepository";
import { parseSheet } from "./repository/sheetSchema";
import type { Sheet } from "./types";

export { parseSheet };

export function saveDraft(target: Sheet): SaveResult {
  return browserDraftRepository.save(target);
}

export function loadDraft(): LoadResult {
  return browserDraftRepository.load();
}

export function emptySheet(): Sheet {
  return blankSheet();
}
