import { useEffect, useState, type ReactNode } from "react";
import { CELL_LABELS, PRESETS } from "../content";
import { DIAGRAM_STRATEGY_LIST } from "../diagrams/registry";
import { SafetyNote } from "../components/SafetyNote";
import { SheetView } from "../components/SheetView";
import { useStudio, type StudioFacade } from "../studio/useStudio";

export function Studio() {
  const studio = useStudio();
  const { sheet, pane, setPane, update, updatePoint, updateCell } = studio;

  return (
    <div className="page studio">
      <header className="page-hero wrap no-print">
        <p className="eyebrow">ブラウザの中だけで作る</p>
        <h1>1枚図解・資料作成スタジオ</h1>
        <p className="lead">
          文字を少なく、図を大きく。勉強会や説明に使う1枚を、この画面で作れます。見本を押すと、文面がまとめて入れ替わります。入力した内容は、すぐにプレビューへ反映されます。
        </p>
        <ol className="steps">
          <li>見本を選ぶ</li>
          <li>言葉を直す</li>
          <li>印刷する、または HTML・Markdown で保存する</li>
        </ol>
      </header>

      <div className="wrap pane-switch no-print" role="group" aria-label="スタジオの表示を切り替える">
        <button type="button" aria-pressed={pane === "edit"} className={pane === "edit" ? "is-on" : ""} onClick={() => setPane("edit")}>
          編集する
        </button>
        <button
          type="button"
          aria-pressed={pane === "preview"}
          className={pane === "preview" ? "is-on" : ""}
          onClick={() => setPane("preview")}
          data-testid="pane-preview"
        >
          1枚を見る・書き出す
        </button>
      </div>

      <div className="wrap studio-grid">
        <form
          className={`editor no-print pane-edit${pane === "edit" ? "" : " pane-off-screen"}`}
          onSubmit={(event) => event.preventDefault()}
          aria-label="1枚の編集"
        >
          <fieldset>
            <legend>見本を選ぶ</legend>
            <div className="preset-list">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`preset-${preset.id}`}
                  aria-pressed={sheet.title === preset.sheet.title}
                  onClick={() => studio.applyPreset(preset.id)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </fieldset>

          <p className="privacy-note" data-testid="privacy-note">
            個人名・連絡先・社外秘の内容は書かないでください。入力はこのブラウザの中だけで扱い、サーバーには送りません。
          </p>

          <label>
            タイトル
            <input data-testid="field-title" value={sheet.title} maxLength={60} onChange={(event) => update({ ...sheet, title: event.target.value })} />
          </label>
          <label>
            対象者・サブタイトル
            <input value={sheet.audience} maxLength={70} onChange={(event) => update({ ...sheet, audience: event.target.value })} />
          </label>
          <label>
            ひとこと結論
            <textarea rows={2} value={sheet.conclusion} maxLength={140} onChange={(event) => update({ ...sheet, conclusion: event.target.value })} />
          </label>

          <fieldset>
            <legend>図解パターン</legend>
            {DIAGRAM_STRATEGY_LIST.map((strategy) => (
              <label key={strategy.id} className="radio">
                <input
                  type="radio"
                  name="pattern"
                  value={strategy.id}
                  checked={sheet.pattern === strategy.id}
                  onChange={() => update({ ...sheet, pattern: strategy.id })}
                />
                <span>
                  <strong>{strategy.label}</strong>
                  <small>{strategy.hint}</small>
                </span>
              </label>
            ))}
          </fieldset>

          {DIAGRAM_STRATEGY_LIST.find((item) => item.id === sheet.pattern)?.usesCells ? (
            <fieldset>
              <legend>9マス（真ん中が目標）</legend>
              <div className="cell-grid">
                {sheet.cells.map((cell, index) => (
                  <label key={CELL_LABELS[index]} className={index === 4 ? "cell-center" : undefined}>
                    {CELL_LABELS[index]}
                    <input value={cell} maxLength={16} aria-label={CELL_LABELS[index]} onChange={(event) => updateCell(index, event.target.value)} />
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          <fieldset>
            <legend>ポイント3つ</legend>
            {sheet.points.map((point, index) => (
              <div key={index} className="point-edit">
                <label>
                  見出し {index + 1}
                  <input
                    value={point.heading}
                    maxLength={22}
                    onChange={(event) => updatePoint(index as 0 | 1 | 2, { heading: event.target.value })}
                  />
                </label>
                <label>
                  短い説明 {index + 1}
                  <textarea
                    rows={2}
                    value={point.text}
                    maxLength={120}
                    onChange={(event) => updatePoint(index as 0 | 1 | 2, { text: event.target.value })}
                  />
                </label>
              </div>
            ))}
          </fieldset>

          <label>
            身近なたとえ枠
            <textarea rows={3} value={sheet.metaphor} maxLength={180} onChange={(event) => update({ ...sheet, metaphor: event.target.value })} />
          </label>
          <label>
            注意点・範囲枠
            <textarea rows={3} value={sheet.caution} maxLength={200} onChange={(event) => update({ ...sheet, caution: event.target.value })} />
          </label>
          <label>
            作成元クレジット
            <input value={sheet.credit} maxLength={30} onChange={(event) => update({ ...sheet, credit: event.target.value })} />
          </label>

          {studio.safety ? <SafetyNote extra="安全に関する言葉があるため、1枚の中にも、誤解しないための範囲を入れています。" /> : null}
          {studio.overflow ? (
            <p className="warn" role="status">
              文字が多めです。1枚に収めるため、各欄を少し短くしてください。
            </p>
          ) : null}

          <div className="editor-actions">
            <button type="button" className="btn btn-navy mobile-only" onClick={() => setPane("preview")}>
              1枚を見て、印刷・書き出しへ進む
            </button>
            <ExportActions studio={studio} className="desktop-only" />
            <p className="actions-label">下書き（このブラウザの中だけ）</p>
            <button type="button" className="btn btn-ghost" onClick={studio.saveDraft} data-testid="save-draft">
              下書きを保存
            </button>
            <button type="button" className="btn btn-ghost" onClick={studio.loadDraft} data-testid="load-draft">
              下書きを読み込む
            </button>
            <button type="button" className="btn btn-ghost" onClick={studio.createNew} data-testid="new-sheet">
              新規作成
            </button>
            <button type="button" className="btn btn-danger" onClick={studio.clearDraft} data-testid="clear-draft" disabled={!studio.hasDraft}>
              保存した下書きを消す
            </button>
          </div>
          <p className="help">
            印刷画面で「PDF に保存」を選ぶと、PDF になります。印刷されるのは、プレビューの1枚だけです。下書きは、このブラウザの中だけに残り、サーバーには送られません。
          </p>
          <StudioStatus studio={studio} />
        </form>

        <div className={`preview-column pane-preview${pane === "preview" ? "" : " pane-off-screen"}`}>
          <p className="preview-label no-print">リアルタイム A4 プレビュー</p>
          <div className="preview-actions no-print mobile-only">
            <ExportActions studio={studio} />
            <button type="button" className="btn btn-ghost" onClick={() => setPane("edit")}>
              編集に戻る
            </button>
            <StudioStatus studio={studio} />
          </div>
          <PreviewFrame>
            <SheetView ref={studio.setSheetNode} sheet={sheet} />
          </PreviewFrame>
        </div>
      </div>
    </div>
  );
}

function ExportActions({ studio, className }: { studio: StudioFacade; className?: string }) {
  return (
    <div className={`export-actions${className ? ` ${className}` : ""}`}>
      <button type="button" className="btn btn-navy" onClick={studio.print} data-testid="print-sheet">
        印刷／PDF保存
      </button>
      <button type="button" className="btn btn-primary" onClick={() => studio.exportAs("html")} data-testid="download-html">
        HTML でダウンロード
      </button>
      <button type="button" className="btn btn-ghost" onClick={() => studio.exportAs("markdown")} data-testid="download-md">
        Markdown でダウンロード
      </button>
    </div>
  );
}

function StudioStatus({ studio }: { studio: StudioFacade }) {
  return (
    <p className="status" role="status" aria-live="polite" data-testid="studio-status">
      {studio.status}
    </p>
  );
}

function PreviewFrame({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);
  const [outer, setOuter] = useState<HTMLDivElement | null>(null);
  const pageWidth = (210 * 96) / 25.4;
  const pageHeight = (297 * 96) / 25.4;

  useEffect(() => {
    if (!outer) return;
    const update = () => setScale(Math.min(1, outer.clientWidth / pageWidth));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    return () => observer.disconnect();
  }, [outer, pageWidth]);

  return (
    <div className="preview-outer" ref={setOuter}>
      <div className="preview-sizer" style={{ height: pageHeight * scale }}>
        <div className="sheet-origin" style={{ width: pageWidth, height: pageHeight, transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
