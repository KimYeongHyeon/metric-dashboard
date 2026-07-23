import { useMemo, useState } from "react";
import { DisagreementInsight } from "../../components/DisagreementInsight";
import { MetricTable } from "../../components/MetricTable";
import { PredictionLegend } from "../../components/PredictionLegend";
import { useFirstVisit } from "../../components/useFirstVisit";
import { useLang } from "../../i18n/LanguageContext";
import type { VlmRetrievalState } from "../../types/engine";
import { vlmComparisonRows } from "./comparisonRows";
import { VLM_PRESETS, VLM_QUERY_SCENES } from "./presets";
import { VlmRankingBoard } from "./VlmRankingBoard";
import type { VlmRankingSide } from "./VlmRankingBoard";

type Stage = "query" | "a" | "b" | "compare";

const GUIDE_KEY = "md-vlm-playground-guide-seen";

const L = {
  ko: {
    step: {
      query: "STEP 1/3 · query를 선택하세요.",
      a: "STEP 2/3 · caption을 클릭해 예측 A의 순위를 만드세요.",
      b: "STEP 3/3 · 같은 caption으로 예측 B의 순위를 만드세요.",
      compare: "COMPARE · 순서를 바꾸며 metric별 선두가 어떻게 달라지는지 확인하세요.",
    },
    chooseQuery: "Query 선택",
    candidatePool: "다음 순위에 추가",
    actions: "편집 동작",
    removeLast: "마지막 항목 제거",
    reset: "빈 상태로 초기화",
    examples: "예시 불러오기",
    metrics: "Live metrics",
    waiting: "두 ranking을 완성하면 비교 metric이 열립니다.",
    relevance: "관련도 주석",
    predictionA: "예측 A",
    predictionB: "예측 B",
    thesis:
      "같은 ranking도 첫 적중, top-K coverage, graded relevance, embedding similarity 중 무엇을 읽는지에 따라 A와 B의 선두가 바뀔 수 있습니다.",
    dismiss: "닫기",
  },
  en: {
    step: {
      query: "STEP 1/3 · Choose a query.",
      a: "STEP 2/3 · Click captions to build Prediction A's ranking.",
      b: "STEP 3/3 · Rank the same captions for Prediction B.",
      compare: "COMPARE · Reorder items and watch which metric leads on A or B.",
    },
    chooseQuery: "Choose a query",
    candidatePool: "Add the next ranked item",
    actions: "Edit actions",
    removeLast: "Remove last item",
    reset: "Reset to empty",
    examples: "Load an example",
    metrics: "Live metrics",
    waiting: "Complete both rankings to unlock comparison metrics.",
    relevance: "Relevance annotation",
    predictionA: "Prediction A",
    predictionB: "Prediction B",
    thesis:
      "The same ranking can lead on A or B depending on whether the metric reads first hit, top-K coverage, graded relevance, or embedding similarity.",
    dismiss: "Dismiss",
  },
} as const;

const RESPONSIVE_CSS = `
.vlm-pg-split {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
  gap: var(--space-5);
  align-items: start;
}
.vlm-pg-results { position: sticky; top: var(--space-4); }
@media (max-width: 900px) {
  .vlm-pg-split { grid-template-columns: minmax(0, 1fr); }
  .vlm-pg-results { position: static; }
}
`;

const pageStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-4)",
  color: "var(--c-text)",
  fontFamily: "var(--font-ui)",
};

const panelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  padding: "var(--space-4)",
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const headingStyle: React.CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-sm)",
};

const stepStyle: React.CSSProperties = {
  alignSelf: "flex-start",
  padding: "var(--space-1) var(--space-3)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--c-text)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  fontWeight: 700,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-2)",
};

const buttonStyle = (active = false): React.CSSProperties => ({
  flex: "1 1 150px",
  minWidth: 0,
  padding: "var(--space-2) var(--space-3)",
  background: "var(--c-surface-2)",
  border: active ? "1px solid var(--c-gt)" : "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: active ? "var(--c-gt-text)" : "var(--c-text)",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
});

const actionStyle: React.CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--c-text)",
  font: "inherit",
  cursor: "pointer",
};

const noteStyle: React.CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-xs)",
  lineHeight: 1.5,
};

const bannerStyle: React.CSSProperties = {
  display: "flex",
  gap: "var(--space-2)",
  alignItems: "flex-start",
  padding: "var(--space-3)",
  background: "var(--bg-brand-primary)",
  border: "1px solid var(--border-brand)",
  borderRadius: "var(--radius-md)",
  color: "var(--text-brand-primary)",
};

function cloneState(state: VlmRetrievalState): VlmRetrievalState {
  return {
    ...state,
    queryEmbedding: [...state.queryEmbedding],
    queryCues: [...state.queryCues],
    items: state.items.map((item) => ({ ...item, embedding: [...item.embedding] })),
    rankingA: [...state.rankingA],
    rankingB: [...state.rankingB],
  };
}

function stage(state?: VlmRetrievalState): Stage {
  if (!state) return "query";
  if (state.rankingA.length < state.items.length) return "a";
  if (state.rankingB.length < state.items.length) return "b";
  return "compare";
}

export default function Playground() {
  const { lang } = useLang();
  const t = L[lang];
  const [state, setState] = useState<VlmRetrievalState>();
  const [activePresetId, setActivePresetId] = useState("");
  const { seen, markSeen } = useFirstVisit(GUIDE_KEY);
  const currentStage = stage(state);
  const rows = useMemo(
    () => (state && currentStage === "compare" ? vlmComparisonRows(state) : []),
    [currentStage, state],
  );

  const selectQuery = (query: (typeof VLM_QUERY_SCENES)[number]) => {
    setState(cloneState(query.state));
    setActivePresetId("");
  };

  const addItem = (id: string) => {
    if (!state || (currentStage !== "a" && currentStage !== "b")) return;
    const key = currentStage === "a" ? "rankingA" : "rankingB";
    setState({ ...state, [key]: [...state[key], id] });
    setActivePresetId("");
  };

  const removeLast = () => {
    if (!state) return;
    const key = currentStage === "b" || currentStage === "compare" ? "rankingB" : "rankingA";
    setState({ ...state, [key]: state[key].slice(0, -1) });
    setActivePresetId("");
  };

  const move = (side: VlmRankingSide, index: number, delta: -1 | 1) => {
    if (!state) return;
    const key = side === "A" ? "rankingA" : "rankingB";
    const ranking = [...state[key]];
    const target = index + delta;
    if (target < 0 || target >= ranking.length) return;
    [ranking[index], ranking[target]] = [ranking[target] as string, ranking[index] as string];
    setState({ ...state, [key]: ranking });
    setActivePresetId("");
  };

  const availableItems = state
    ? state.items.filter((item) => {
        const ranking = currentStage === "a" ? state.rankingA : state.rankingB;
        return !ranking.includes(item.id);
      })
    : [];

  return (
    <div style={pageStyle}>
      <style>{RESPONSIVE_CSS}</style>
      <PredictionLegend
        gtLabel={t.relevance}
        a={{ name: t.predictionA }}
        b={{ name: t.predictionB }}
      />
      <span style={stepStyle}>{t.step[currentStage]}</span>

      {currentStage === "query" ? (
        <section style={panelStyle}>
          <h3 style={headingStyle}>{t.chooseQuery}</h3>
          <div style={rowStyle}>
            {VLM_QUERY_SCENES.map((query) => (
              <button key={query.id} type="button" style={buttonStyle()} onClick={() => selectQuery(query)}>
                <strong>{query.label[lang]}</strong>
                <br />
                <span style={noteStyle}>{query.cues.map((cue) => cue[lang]).join(" · ")}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {state ? (
        <div className="vlm-pg-split">
          <div style={pageStyle}>
            <VlmRankingBoard state={state} onMove={currentStage === "compare" ? move : undefined} />

            {currentStage === "a" || currentStage === "b" ? (
              <section style={panelStyle}>
                <h3 style={headingStyle}>{t.candidatePool}</h3>
                <div style={rowStyle}>
                  {availableItems.map((item) => (
                    <button key={item.id} type="button" style={buttonStyle()} onClick={() => addItem(item.id)}>
                      {item.label[lang]} · rel {item.relevance}
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            <section style={panelStyle}>
              <h3 style={headingStyle}>{t.actions}</h3>
              <div style={rowStyle}>
                <button
                  type="button"
                  style={actionStyle}
                  disabled={currentStage === "query"}
                  onClick={removeLast}
                >
                  {t.removeLast}
                </button>
                <button type="button" style={actionStyle} onClick={() => {
                  setState(undefined);
                  setActivePresetId("");
                }}>
                  {t.reset}
                </button>
              </div>
            </section>

            <details style={panelStyle}>
              <summary style={{ cursor: "pointer" }}>{t.examples}</summary>
              <div style={rowStyle}>
                {VLM_PRESETS.map((preset) => {
                  const active = preset.id === activePresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      style={buttonStyle(active)}
                      onClick={() => {
                        setState(cloneState(preset.state));
                        setActivePresetId(preset.id);
                      }}
                    >
                      <strong>{lang === "ko" ? preset.labelKo : preset.label}</strong>
                      <br />
                      <span style={noteStyle}>
                        {lang === "ko" ? preset.descriptionKo : preset.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </details>
          </div>

          <section className="vlm-pg-results" style={panelStyle}>
            <h3 style={headingStyle}>{t.metrics}</h3>
            {currentStage === "compare" ? (
              <>
                {!seen ? (
                  <aside role="note" style={bannerStyle}>
                    <span>{t.thesis}</span>
                    <button type="button" style={actionStyle} aria-label={t.dismiss} onClick={markSeen}>×</button>
                  </aside>
                ) : null}
                <DisagreementInsight rows={rows} />
                <MetricTable rows={rows} showRelativeCue showBars />
              </>
            ) : (
              <p style={noteStyle}>{t.waiting}</p>
            )}
          </section>
        </div>
      ) : (
        <details style={panelStyle}>
          <summary style={{ cursor: "pointer" }}>{t.examples}</summary>
          <div style={rowStyle}>
            {VLM_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                style={buttonStyle()}
                onClick={() => {
                  setState(cloneState(preset.state));
                  setActivePresetId(preset.id);
                }}
              >
                <strong>{lang === "ko" ? preset.labelKo : preset.label}</strong>
                <br />
                <span style={noteStyle}>
                  {lang === "ko" ? preset.descriptionKo : preset.description}
                </span>
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
