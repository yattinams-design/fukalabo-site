import type { ReactElement } from "react";
import type { Point } from "../types";

export type DiagramRenderProps = {
  points: readonly Point[];
  cells: readonly string[];
  markerId: string;
};

function Lines({
  text,
  x,
  y,
  size = 8,
  fill = "#1a3144",
  weight = 700,
}: {
  text: string;
  x: number;
  y: number;
  size?: number;
  fill?: string;
  weight?: number;
}) {
  const source = text.trim() || "（空欄）";
  const lines: string[] = [];
  for (let index = 0; index < source.length && lines.length < 3; index += size) {
    lines.push(source.slice(index, index + size));
  }
  const start = y - ((lines.length - 1) * 16) / 2;
  return (
    <text x={x} y={start} textAnchor="middle" fill={fill} fontSize="13" fontWeight={weight}>
      {lines.map((line, index) => (
        <tspan key={line + index} x={x} dy={index === 0 ? 0 : 16}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export function StepsDiagram({ points, markerId }: DiagramRenderProps): ReactElement {
  const boxes = [36, 250, 464];
  return (
    <svg viewBox="0 0 680 210" role="img" aria-label="3ステップの図">
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L7 3 L0 6 Z" fill="#8f4d32" />
        </marker>
      </defs>
      {boxes.map((x, index) => (
        <g key={x}>
          {index < 2 ? (
            <line
              x1={x + 168}
              y1={108}
              x2={boxes[index + 1] - 10}
              y2={108}
              stroke="#8f4d32"
              strokeWidth="2"
              markerEnd={`url(#${markerId})`}
            />
          ) : null}
          <circle cx={x + 80} cy={28} r={16} fill="#1a3144" />
          <text x={x + 80} y={33} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">
            {index + 1}
          </text>
          <rect x={x} y={52} width={160} height={120} rx="16" fill="#fffcf8" stroke="#e4dacb" />
          <Lines text={points[index]?.heading ?? ""} x={x + 80} y={112} size={8} />
        </g>
      ))}
    </svg>
  );
}

export function CompareDiagram({ points }: DiagramRenderProps): ReactElement {
  return (
    <svg viewBox="0 0 680 230" role="img" aria-label="左右を比べる図">
      <rect x="16" y="16" width="300" height="140" rx="16" fill="#e4f0ed" stroke="#2c5c55" />
      <rect x="364" y="16" width="300" height="140" rx="16" fill="#f6e6dc" stroke="#8f4d32" />
      <circle cx="340" cy="86" r="28" fill="#1a3144" />
      <text x="340" y="91" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        比べる
      </text>
      <Lines text={points[0]?.heading ?? ""} x={166} y={86} size={9} />
      <Lines text={points[1]?.heading ?? ""} x={514} y={86} size={9} />
      <rect x="16" y="168" width="648" height="48" rx="12" fill="#1a3144" />
      <Lines text={points[2]?.heading ?? ""} x={340} y={192} size={16} fill="#faf7f2" />
    </svg>
  );
}

export function MandalaDiagram({ cells }: DiagramRenderProps): ReactElement {
  const label = `9マスの図。真ん中は${cells[4] || "目標"}。`;
  return (
    <svg viewBox="0 0 660 300" role="img" aria-label={label}>
      {cells.map((cell, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        const x = 16 + col * 212;
        const y = 8 + row * 96;
        const center = index === 4;
        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width="200"
              height="88"
              rx="14"
              fill={center ? "#1a3144" : "#fffcf8"}
              stroke={center ? "#8f4d32" : "#e4dacb"}
              strokeWidth={center ? 2.5 : 1}
            />
            {center ? (
              <text x={x + 100} y={y + 20} textAnchor="middle" fill="#e7c7a1" fontSize="11" fontWeight="700">
                目標
              </text>
            ) : null}
            <Lines text={cell} x={x + 100} y={center ? y + 52 : y + 46} size={8} fill={center ? "#faf7f2" : "#1a3144"} />
          </g>
        );
      })}
    </svg>
  );
}

const GUARD_CHIPS = ["反撃しない", "自動ブレーキ（試作）", "おとり検知（試作）", "封印の検証（提供中）"];

export function GuardDiagram({ points, markerId }: DiagramRenderProps): ReactElement {
  return (
    <svg viewBox="0 0 680 236" role="img" aria-label="専用受付窓口と、自動遮断防壁（反撃なし・標準搭載（提供中））の図">
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L7 3 L0 6 Z" fill="#2c5c55" />
        </marker>
      </defs>
      <text x="340" y="16" textAnchor="middle" fill="#8f4d32" fontSize="13" fontWeight="700">
        自動遮断防壁（反撃なし・標準搭載（提供中））
      </text>
      <rect x="18" y="36" width="168" height="78" rx="14" fill="#fffcf8" stroke="#e4dacb" />
      <Lines text={points[0]?.heading ?? "現場"} x={102} y={76} size={8} />
      <line x1="190" y1="75" x2="228" y2="75" stroke="#2c5c55" strokeWidth="2" markerEnd={`url(#${markerId})`} />
      <circle cx="340" cy="75" r="58" fill="#1a3144" />
      <text x="340" y="71" textAnchor="middle" fill="#faf7f2" fontSize="13" fontWeight="700">
        専用受付
      </text>
      <text x="340" y="90" textAnchor="middle" fill="#e7c7a1" fontSize="11">
        窓口
      </text>
      <line x1="402" y1="75" x2="470" y2="75" stroke="#2c5c55" strokeWidth="2" markerEnd={`url(#${markerId})`} />
      <rect x="476" y="36" width="184" height="78" rx="14" fill="#e4f0ed" stroke="#2c5c55" />
      <Lines text={points[1]?.heading ?? "社内"} x={568} y={76} size={8} />
      <rect x="196" y="128" width="288" height="32" rx="16" fill="#f6e6dc" stroke="#8f4d32" />
      <text x="340" y="149" textAnchor="middle" fill="#8f4d32" fontSize="13" fontWeight="700">
        窓口の社外通信は 0
      </text>
      {GUARD_CHIPS.map((chip, index) => (
        <g key={chip}>
          <rect x={18 + index * 166} y={176} width="156" height="36" rx="10" fill="#fffcf8" stroke="#1a3144" />
          <text x={96 + index * 166} y={199} textAnchor="middle" fill="#1a3144" fontSize="11" fontWeight="700">
            {chip}
          </text>
        </g>
      ))}
    </svg>
  );
}
