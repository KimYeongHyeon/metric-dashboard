import type { Lang } from "../../i18n/LanguageContext";
import { useLang } from "../../i18n/LanguageContext";
import type { VlmRetrievalState } from "../../types/engine";

type Side = "A" | "B";

const L = {
  ko: {
    query: "질의 영상 단서",
    predictionA: "예측 A 순위",
    predictionB: "예측 B 순위",
    empty: "아직 항목이 없습니다.",
    up: "위로 이동",
    down: "아래로 이동",
    relevance: ["관련 없음", "부분 관련", "관련", "정확"],
    visual: "선택한 query의 영상 단서 도식",
  },
  en: {
    query: "Query image cues",
    predictionA: "Prediction A ranking",
    predictionB: "Prediction B ranking",
    empty: "No ranked items yet.",
    up: "Move up",
    down: "Move down",
    relevance: ["unrelated", "partial", "relevant", "exact"],
    visual: "Schematic visual cues for the selected query",
  },
} as const;

const BOARD_CSS = `
.vlm-ranking-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}
.vlm-ranking-grid-compact {
  grid-template-columns: minmax(0, 1fr);
}
.vlm-ranking-grid-compact svg[data-query-visual] {
  display: block;
  max-width: 360px;
  margin-inline: auto;
}
.vlm-move-button { min-width: 32px; min-height: 32px; }
@media (max-width: 760px) {
  .vlm-ranking-grid { grid-template-columns: minmax(0, 1fr); }
  .vlm-move-button { min-width: 44px; min-height: 44px; }
}
`;

const boardStyle: React.CSSProperties = {
  fontFamily: "var(--font-ui)",
  color: "var(--c-text)",
};

const panelStyle: React.CSSProperties = {
  minWidth: 0,
  padding: "var(--space-3)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const headingStyle = (color: string): React.CSSProperties => ({
  margin: "0 0 var(--space-2)",
  color,
  fontSize: "var(--text-sm)",
});

const cueListStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-1)",
  marginTop: "var(--space-2)",
};

const queryLabelStyle: React.CSSProperties = {
  margin: "var(--space-2) 0 0",
  color: "var(--c-gt-text)",
  fontSize: "var(--text-sm)",
  fontWeight: 700,
};

const cueStyle: React.CSSProperties = {
  padding: "var(--space-1) var(--space-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--c-gt-text)",
  fontSize: "var(--text-xs)",
};

const listStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-2)",
  margin: 0,
  padding: 0,
  listStyle: "none",
};

const itemStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr) auto",
  gap: "var(--space-2)",
  alignItems: "center",
  padding: "var(--space-2)",
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
};

const rankStyle: React.CSSProperties = {
  color: "var(--c-text-dim)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
};

const labelStyle: React.CSSProperties = {
  minWidth: 0,
  color: "var(--c-text)",
  fontSize: "var(--text-xs)",
  lineHeight: 1.4,
};

const relevanceStyle: React.CSSProperties = {
  display: "inline-flex",
  padding: "0 var(--space-1)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--c-text-dim)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  whiteSpace: "nowrap",
};

const controlsStyle: React.CSSProperties = {
  display: "inline-flex",
  gap: "var(--space-1)",
};

const moveButtonStyle: React.CSSProperties = {
  padding: "0 var(--space-1)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--c-text)",
  cursor: "pointer",
};

const emptyStyle: React.CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-xs)",
};

const legendStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-3)",
  marginTop: "var(--space-3)",
  color: "var(--c-text-dim)",
  fontSize: "var(--text-xs)",
};

function localized(text: { readonly ko: string; readonly en: string }, lang: Lang): string {
  return text[lang];
}

function QueryCueMarks({
  visual,
}: {
  visual: VlmRetrievalState["queryVisual"];
}) {
  if (visual === "no-pneumothorax") {
    return (
      <g data-query-mark="no-pneumothorax" fill="none" stroke="var(--c-gt)" strokeWidth="4">
        <path d="M45 34 C35 48 35 69 43 79" />
        <path d="M135 34 C145 48 145 69 137 79" />
      </g>
    );
  }
  if (visual === "bilateral-effusion") {
    return (
      <g data-query-mark="bilateral-effusion" fill="var(--c-gt)" fillOpacity="0.62">
        <path d="M36 75 Q54 88 70 75 L68 88 Q52 98 40 88 Z" />
        <path d="M144 75 Q126 88 110 75 L112 88 Q128 98 140 88 Z" />
      </g>
    );
  }
  return <circle data-query-mark="opacity" cx="122" cy="68" r="9" fill="var(--c-gt)" fillOpacity="0.72" />;
}

function QueryPanel({ state, lang }: { state: VlmRetrievalState; lang: Lang }) {
  const t = L[lang];
  return (
    <section style={panelStyle}>
      <h3 style={headingStyle("var(--c-gt-text)")}>{t.query}</h3>
      <svg
        width="100%"
        viewBox="0 0 180 110"
        role="img"
        aria-label={t.visual}
        data-query-visual={state.queryVisual}
      >
        <rect x="1" y="1" width="178" height="108" rx="8" fill="var(--c-surface)" stroke="var(--c-border)" />
        <path d="M52 24 C30 38 28 84 58 92 C72 82 74 42 62 27 Z" fill="none" stroke="var(--c-gt)" strokeWidth="3" />
        <path d="M128 24 C150 38 152 84 122 92 C108 82 106 42 118 27 Z" fill="none" stroke="var(--c-gt)" strokeWidth="3" />
        <line x1="90" y1="18" x2="90" y2="94" stroke="var(--c-border)" strokeDasharray="4 4" />
        <QueryCueMarks visual={state.queryVisual} />
      </svg>
      <p style={queryLabelStyle}>{localized(state.queryLabel, lang)}</p>
      <div style={cueListStyle}>
        {state.queryCues.map((cue) => (
          <span key={cue.en} style={cueStyle}>{localized(cue, lang)}</span>
        ))}
      </div>
    </section>
  );
}

function RankingPanel({
  side,
  state,
  lang,
  onMove,
}: {
  side: Side;
  state: VlmRetrievalState;
  lang: Lang;
  onMove?: (side: Side, index: number, delta: -1 | 1) => void;
}) {
  const t = L[lang];
  const ranking = side === "A" ? state.rankingA : state.rankingB;
  const byId = new Map(state.items.map((item) => [item.id, item]));
  const items = ranking.flatMap((id) => {
    const item = byId.get(id);
    return item ? [item] : [];
  });
  const color = side === "A" ? "var(--c-pred-a-text)" : "var(--c-pred-b-text)";
  return (
    <section data-vlm-ranking={side} style={panelStyle}>
      <h3 style={headingStyle(color)}>{side === "A" ? t.predictionA : t.predictionB}</h3>
      {items.length === 0 ? (
        <p style={emptyStyle}>{t.empty}</p>
      ) : (
        <ol style={listStyle}>
          {items.map((item, index) => (
            <li key={item.id} style={itemStyle}>
              <span style={rankStyle}>{index + 1}</span>
              <span style={labelStyle}>
                {localized(item.label, lang)}{" "}
                <span style={relevanceStyle}>
                  rel {item.relevance} · {t.relevance[item.relevance] ?? t.relevance[0]}
                </span>
              </span>
              {onMove ? (
                <span style={controlsStyle}>
                  <button
                    type="button"
                    className="vlm-move-button"
                    style={moveButtonStyle}
                    aria-label={`${localized(item.label, lang)}: ${t.up}`}
                    disabled={index === 0}
                    onClick={() => onMove(side, index, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="vlm-move-button"
                    style={moveButtonStyle}
                    aria-label={`${localized(item.label, lang)}: ${t.down}`}
                    disabled={index === items.length - 1}
                    onClick={() => onMove(side, index, 1)}
                  >
                    ↓
                  </button>
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function VlmRankingBoard({
  state,
  onMove,
  compact = false,
}: {
  state: VlmRetrievalState;
  onMove?: (side: Side, index: number, delta: -1 | 1) => void;
  compact?: boolean;
}) {
  const { lang } = useLang();
  const t = L[lang];
  return (
    <div style={boardStyle}>
      <style>{BOARD_CSS}</style>
      <div className={`vlm-ranking-grid${compact ? " vlm-ranking-grid-compact" : ""}`}>
        <QueryPanel state={state} lang={lang} />
        <RankingPanel side="A" state={state} lang={lang} onMove={onMove} />
        <RankingPanel side="B" state={state} lang={lang} onMove={onMove} />
      </div>
      <div style={legendStyle} aria-label={lang === "ko" ? "관련도 범례" : "Relevance legend"}>
        {t.relevance.map((label, grade) => (
          <span key={label} style={relevanceStyle}>rel {grade} · {label}</span>
        ))}
      </div>
    </div>
  );
}

export type { Side as VlmRankingSide };
