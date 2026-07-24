import type { CSSProperties } from "react";
import { useLang } from "../../i18n/LanguageContext";
import type {
  BinaryClass,
  ReaderStudyReading,
  ReaderStudyState,
} from "../../types/engine";

const L = {
  ko: {
    empty: "아직 판독 관측이 없습니다.",
    reader: "판독자",
    case: "증례",
    actual: "정답",
    ai: "AI",
    unaided: "단독",
    assisted: "AI 보조",
    time: "시간 변화",
    workload: "부담 변화",
    positive: "양성",
    negative: "음성",
    toggle: "판정 전환",
    label: "판독자×증례 paired observation",
  },
  en: {
    empty: "No reader observations yet.",
    reader: "Reader",
    case: "Case",
    actual: "Truth",
    ai: "AI",
    unaided: "Unaided",
    assisted: "AI-assisted",
    time: "Time change",
    workload: "Workload change",
    positive: "positive",
    negative: "negative",
    toggle: "Toggle decision",
    label: "Reader-by-case paired observations",
  },
} as const;

const wrapStyle: CSSProperties = {
  overflowX: "auto",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const tableStyle: CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  color: "var(--c-text)",
  fontFamily: "var(--font-ui)",
  fontSize: "var(--text-xs)",
};

const cellStyle: CSSProperties = {
  padding: "var(--space-2)",
  borderBottom: "1px solid var(--c-border)",
  textAlign: "left",
  whiteSpace: "nowrap",
};

const headStyle: CSSProperties = {
  ...cellStyle,
  color: "var(--c-text-dim)",
  background: "var(--c-surface-2)",
  fontWeight: 600,
};

const chipStyle = (value: BinaryClass, color: string): CSSProperties => ({
  minWidth: 42,
  padding: "var(--space-1) var(--space-2)",
  color,
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  font: "inherit",
  fontWeight: 700,
  cursor: "default",
  opacity: value === "positive" ? 1 : 0.78,
});

function glyph(value: BinaryClass): string {
  return value === "positive" ? "+" : "−";
}

function Decision({
  value,
  color,
  label,
  onToggle,
}: {
  value: BinaryClass;
  color: string;
  label: string;
  onToggle?: () => void;
}) {
  if (!onToggle) {
    return (
      <span role="img" aria-label={`${label}: ${value}`} style={chipStyle(value, color)}>
        {glyph(value)}
      </span>
    );
  }
  return (
    <button
      type="button"
      style={{ ...chipStyle(value, color), cursor: "pointer" }}
      aria-label={`${label}: ${value}`}
      title={label}
      onClick={onToggle}
    >
      {glyph(value)}
    </button>
  );
}

function toggle(value: BinaryClass): BinaryClass {
  return value === "positive" ? "negative" : "positive";
}

export default function ReaderStudyBoard({
  state,
  onChange,
  compact = false,
}: {
  state: ReaderStudyState;
  onChange?: (state: ReaderStudyState) => void;
  compact?: boolean;
}) {
  const { lang } = useLang();
  const t = L[lang];

  const update = (
    index: number,
    field: "unaided" | "assisted",
    reading: ReaderStudyReading,
  ) => {
    if (!onChange) return;
    onChange({
      readings: state.readings.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: toggle(reading[field]) } : item),
    });
  };

  if (state.readings.length === 0) {
    return (
      <div
        role="img"
        aria-label={t.label}
        style={{
          padding: "var(--space-8)",
          textAlign: "center",
          color: "var(--c-text-dim)",
          border: "1px dashed var(--c-border)",
          borderRadius: "var(--radius-md)",
        }}
      >
        {t.empty}
      </div>
    );
  }

  return (
    <div
      className={`reader-study-board${compact ? " reader-study-board-compact" : ""}`}
      style={wrapStyle}
      role="region"
      aria-label={t.label}
    >
      <style>{`
        .reader-study-board table { min-width:620px; }
        @media (max-width:520px) {
          .reader-study-board { overflow:visible !important; border:0 !important; }
          .reader-study-board table { display:block; min-width:0; }
          .reader-study-board thead { display:none; }
          .reader-study-board tbody { display:grid; gap:var(--space-2); }
          .reader-study-board tr {
            display:grid;
            grid-template-columns:repeat(4,minmax(0,1fr));
            gap:var(--space-2);
            padding:var(--space-3);
            background:var(--c-surface-2);
            border:1px solid var(--c-border);
            border-radius:var(--radius-md);
          }
          .reader-study-board-compact tr {
            grid-template-columns:repeat(3,minmax(0,1fr));
          }
          .reader-study-board [data-reader-cell] {
            padding:0 !important;
            border:0 !important;
            text-align:center !important;
            white-space:normal !important;
          }
          .reader-study-board [data-reader-cell]::before {
            content:attr(data-label);
            display:block;
            margin-bottom:var(--space-1);
            color:var(--c-text-dim);
            font-size:10px;
            font-weight:500;
          }
          .reader-study-board .reader-wide-cell {
            grid-column:span 2;
          }
        }
      `}</style>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headStyle}>{t.reader}</th>
            <th style={headStyle}>{t.case}</th>
            <th style={headStyle}>{t.actual}</th>
            <th style={headStyle}>{t.ai}</th>
            <th style={headStyle}>{t.unaided}</th>
            <th style={headStyle}>{t.assisted}</th>
            {!compact && <th style={headStyle}>{t.time}</th>}
            {!compact && <th style={headStyle}>{t.workload}</th>}
          </tr>
        </thead>
        <tbody>
          {state.readings.map((reading, index) => (
            <tr key={`${reading.readerId}-${reading.caseId}-${index}`}>
              <th data-reader-cell data-label={t.reader} scope="row" style={cellStyle}>{reading.readerId}</th>
              <td data-reader-cell data-label={t.case} style={cellStyle}>{reading.caseId}</td>
              <td data-reader-cell data-label={t.actual} style={cellStyle}>
                <Decision
                  value={reading.actual}
                  color="var(--c-gt-text)"
                  label={`${t.actual} ${reading.actual === "positive" ? t.positive : t.negative}`}
                />
              </td>
              <td data-reader-cell data-label={t.ai} style={cellStyle}>
                <Decision
                  value={reading.ai}
                  color="var(--c-warn-text)"
                  label={`AI ${reading.ai === "positive" ? t.positive : t.negative}`}
                />
              </td>
              <td data-reader-cell data-label={t.unaided} style={cellStyle}>
                <Decision
                  value={reading.unaided}
                  color="var(--c-pred-a-text)"
                  label={`${t.unaided} ${reading.unaided === "positive" ? t.positive : t.negative}. ${t.toggle}`}
                  onToggle={onChange ? () => update(index, "unaided", reading) : undefined}
                />
              </td>
              <td data-reader-cell data-label={t.assisted} style={cellStyle}>
                <Decision
                  value={reading.assisted}
                  color="var(--c-pred-b-text)"
                  label={`${t.assisted} ${reading.assisted === "positive" ? t.positive : t.negative}. ${t.toggle}`}
                  onToggle={onChange ? () => update(index, "assisted", reading) : undefined}
                />
              </td>
              {!compact && (
                <td data-reader-cell data-label={t.time} className="reader-wide-cell" style={cellStyle}>
                  {reading.unaidedTimeSec}s → {reading.assistedTimeSec}s
                </td>
              )}
              {!compact && (
                <td data-reader-cell data-label={t.workload} className="reader-wide-cell" style={cellStyle}>
                  {reading.unaidedWorkload} → {reading.assistedWorkload}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
