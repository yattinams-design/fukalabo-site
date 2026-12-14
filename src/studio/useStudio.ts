import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { blankSheet, PRESETS } from "../content";
import { EXPORTERS, type SheetExporter } from "../exportSheet";
import { setLeaveGuard } from "../navigationGuard";
import { browserDraftRepository, type DraftRepository } from "../repository/draftRepository";
import { needsSafetyNote } from "../sheetRules";
import type { Point, Sheet } from "../types";
import {
  clearDraftCommand,
  CONFIRM,
  formatSavedAt,
  loadFailureMessage,
  loadSuccessMessage,
  saveMessage,
} from "./studioMessages";

export type StudioPane = "edit" | "preview";

export type StudioDeps = {
  repository?: DraftRepository;
  confirm?: (message: string) => boolean;
};

const defaultConfirm = (message: string) => window.confirm(message);

/**
 * Facade（GoF）：スタジオの状態（編集中の1枚・未保存・表示中の面・知らせ）と操作
 * （見本・新規・保存・読込・消去・書き出し・離脱確認）を一つの窓口にまとめる。
 * 画面（Studio.tsx）はこのフックの戻り値だけを使い、保存先や書き出し手順を知らない。
 */
export function useStudio({ repository = browserDraftRepository, confirm = defaultConfirm }: StudioDeps = {}) {
  const [sheet, setSheet] = useState<Sheet>(() => structuredClone(PRESETS[0].sheet));
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState("見本「サーバーとデータベースとは？」を表示しています。");
  const [pane, setPane] = useState<StudioPane>("edit");
  const [overflow, setOverflow] = useState(false);
  const [sheetNode, setSheetNode] = useState<HTMLElement | null>(null);
  const [hasDraft, setHasDraft] = useState(false);
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

  // 保存済みの下書きがあれば、自動では戻さず、知らせだけ出す（勝手に上書きしない）。
  useEffect(() => {
    const peek = repository.peek();
    setHasDraft(peek.exists);
    if (peek.exists) {
      const when = formatSavedAt(peek.savedAt);
      setStatus(
        when
          ? `保存した下書き（${when}）があります。「下書きを読み込む」で戻せます。`
          : "保存した下書きがあります。「下書きを読み込む」で戻せます。",
      );
    }
  }, [repository]);

  // 文字あふれの判定。フォント読込や幅の変化のあとにも測り直す。
  useEffect(() => {
    if (!sheetNode) return;
    const measure = () => setOverflow(sheetNode.scrollHeight > sheetNode.clientHeight + 2);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(sheetNode);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => observer?.disconnect();
  }, [sheet, sheetNode]);

  // 未保存のまま離れるときの確認（タブを閉じる・再読込・別ページへの移動）。
  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    const release = setLeaveGuard(() => !dirtyRef.current || confirm(CONFIRM.leave));
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      release();
    };
  }, [confirm]);

  const update = useCallback((next: Sheet) => {
    setSheet(next);
    setDirty(true);
  }, []);

  const updatePoint = useCallback(
    (index: 0 | 1 | 2, patch: Partial<Point>) => {
      const points = sheet.points.map((point, pointIndex) =>
        pointIndex === index ? { ...point, ...patch } : point,
      ) as Sheet["points"];
      update({ ...sheet, points });
    },
    [sheet, update],
  );

  const updateCell = useCallback(
    (index: number, value: string) => {
      const cells = [...sheet.cells] as Sheet["cells"];
      cells[index] = value;
      update({ ...sheet, cells });
    },
    [sheet, update],
  );

  const applyPreset = useCallback(
    (id: string) => {
      const preset = PRESETS.find((item) => item.id === id);
      if (!preset) return;
      if (dirty && !confirm(CONFIRM.replaceWithPreset)) return;
      setSheet(structuredClone(preset.sheet));
      setDirty(false);
      setStatus(`見本「${preset.label}」を読み込みました。`);
      setPane("preview");
    },
    [confirm, dirty],
  );

  const createNew = useCallback(() => {
    if (dirty && !confirm(CONFIRM.createNew)) return;
    setSheet(blankSheet());
    setDirty(false);
    setStatus("新しい1枚を用意しました。");
  }, [confirm, dirty]);

  const saveDraft = useCallback(() => {
    const result = repository.save(sheet);
    if (result.ok) {
      setDirty(false);
      setHasDraft(true);
    }
    setStatus(saveMessage(result));
  }, [repository, sheet]);

  const loadDraft = useCallback(() => {
    const result = repository.load();
    if (result.kind !== "ok") {
      setStatus(loadFailureMessage(result));
      return;
    }
    if (dirty && !confirm(CONFIRM.replaceWithDraft)) return;
    setSheet(result.sheet);
    setDirty(false);
    setStatus(loadSuccessMessage(result.savedAt));
  }, [confirm, dirty, repository]);

  const clearDraft = useCallback(() => {
    const { cleared, message } = clearDraftCommand(repository, confirm);
    if (cleared) setHasDraft(false);
    setStatus(message);
  }, [confirm, repository]);

  const exportAs = useCallback(
    (id: SheetExporter["id"]) => {
      const result = EXPORTERS[id].run({ sheet, sheetEl: sheetNode });
      setStatus(result.message);
    },
    [sheet, sheetNode],
  );

  const print = useCallback(() => {
    window.print();
  }, []);

  const safety = useMemo(() => needsSafetyNote(sheet), [sheet]);

  return {
    sheet,
    dirty,
    status,
    pane,
    setPane,
    overflow,
    setSheetNode,
    hasDraft,
    safety,
    update,
    updatePoint,
    updateCell,
    applyPreset,
    createNew,
    saveDraft,
    loadDraft,
    clearDraft,
    exportAs,
    print,
  };
}

export type StudioFacade = ReturnType<typeof useStudio>;
