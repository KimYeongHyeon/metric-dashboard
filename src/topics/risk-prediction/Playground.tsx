import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { DisagreementInsight } from "../../components/DisagreementInsight";
import { MetricTable } from "../../components/MetricTable";
import { useFirstVisit } from "../../components/useFirstVisit";
import { useLang } from "../../i18n/LanguageContext";
import type {
  RiskPredictionCase,
  RiskPredictionState,
} from "../../types/engine";
import { riskComparisonRows } from "./comparisonRows";
import { cloneRiskState, emptyRiskState } from "./scenarioData";
import { RISK_PRESETS } from "./presets";
import {
  RiskPredictionLegend,
  RiskPredictionPlot,
} from "./RiskPredictionPlot";

const GUIDE_KEY = "md-risk-prediction-playground-guide-seen";

const L = {
  ko: {
    title: "환자 cohort를 직접 구성하세요",
    subtitle:
      "각 환자의 follow-up·event/censoring·예측 A/B risk를 추가하면 time-aware metric이 즉시 갱신됩니다.",
    step: (value: number) => `단계 ${value}/3`,
    first: "첫 환자를 추가하세요.",
    diversify: "event와 non-event/censored 사례를 합쳐 최소 4명을 구성하세요.",
    compare: "metric별로 A와 B 중 어느 쪽이 앞서는지 비교하세요.",
    examples: "예시 불러오기",
    presetGroup: "Risk prediction preset",
    patient: "환자",
    eventTime: "event / censor time",
    observed: "event observed",
    event: "event",
    censored: "censored",
    riskA: "예측 A risk",
    riskB: "예측 B risk",
    add: "환자 추가",
    undo: "마지막 환자 제거",
    reset: "빈 상태로 초기화",
    horizon: "평가 horizon",
    threshold: "action threshold",
    metrics: "실시간 지표 (A 대 B)",
    gated: "비교 가능한 event와 non-event 사례가 모이면 지표가 열립니다.",
    dismiss: "닫기",
    showGuide: "핵심 안내 다시 보기",
    thesis:
      "같은 cohort에서도 ranking·probability error·action threshold가 묻는 질문이 달라 A/B의 선두가 바뀔 수 있습니다.",
  },
  en: {
    title: "Build a patient cohort from scratch",
    subtitle:
      "Add each patient's follow-up, event/censoring, and predicted A/B risk to update time-aware metrics immediately.",
    step: (value: number) => `Step ${value} of 3`,
    first: "Add the first patient.",
    diversify: "Build at least four patients with both event and non-event/censored cases.",
    compare: "Compare which prediction leads under each metric.",
    examples: "Load an example",
    presetGroup: "Risk prediction presets",
    patient: "Patient",
    eventTime: "Event / censor time",
    observed: "Event observed",
    event: "event",
    censored: "censored",
    riskA: "Prediction A risk",
    riskB: "Prediction B risk",
    add: "Add patient",
    undo: "Remove last patient",
    reset: "Reset to empty",
    horizon: "Evaluation horizon",
    threshold: "Action threshold",
    metrics: "Live metrics (A vs B)",
    gated: "Metrics unlock after comparable event and non-event cases are present.",
    dismiss: "Dismiss",
    showGuide: "Show thesis note again",
    thesis:
      "On the same cohort, ranking, probability error, and the action threshold ask different questions, so the A/B lead can change.",
  },
} as const;

const pageStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-5)",
  color: "var(--c-text)",
  fontFamily: "var(--font-ui)",
};

const panelStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  minWidth: 0,
  padding: "var(--space-4)",
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const buttonStyle: CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  color: "var(--c-text)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  fontSize: "var(--text-sm)",
};

const inputStyle: CSSProperties = {
  width: "100%",
  padding: "var(--space-2)",
  color: "var(--c-text)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  fontFamily: "var(--font-mono)",
};

function stage(state: RiskPredictionState): 1 | 2 | 3 {
  if (state.cases.length === 0) return 1;
  const hasEvent = state.cases.some((case_) => case_.eventObserved);
  const hasNonEvent = state.cases.some(
    (case_) => !case_.eventObserved || case_.eventTime > state.horizon,
  );
  return state.cases.length >= 4 && hasEvent && hasNonEvent ? 3 : 2;
}

export default function RiskPredictionPlayground() {
  const { lang } = useLang();
  const t = L[lang];
  const [state, setState] = useState<RiskPredictionState>(emptyRiskState);
  const [activePreset, setActivePreset] = useState("");
  const [eventTime, setEventTime] = useState(3);
  const [eventObserved, setEventObserved] = useState(true);
  const [riskA, setRiskA] = useState(0.6);
  const [riskB, setRiskB] = useState(0.5);
  const { seen, markSeen, reset: resetGuide } = useFirstVisit(GUIDE_KEY);
  const currentStage = stage(state);
  const rows = useMemo(() => riskComparisonRows(state), [state]);
  const selectedPreset = RISK_PRESETS.find((preset) => preset.id === activePreset);

  function detach(next: RiskPredictionState) {
    setState(next);
    setActivePreset("");
  }

  function addPatient() {
    if (
      eventTime <= 0 ||
      riskA < 0 ||
      riskA > 1 ||
      riskB < 0 ||
      riskB > 1
    ) return;
    const next: RiskPredictionCase = {
      id: `P${state.cases.length + 1}`,
      eventTime,
      eventObserved,
      riskA,
      riskB,
    };
    detach({ ...state, cases: [...state.cases, next] });
  }

  function loadPreset(id: string) {
    const preset = RISK_PRESETS.find((item) => item.id === id);
    if (!preset) return;
    setState(cloneRiskState(preset.state));
    setActivePreset(id);
  }

  return (
    <main style={pageStyle}>
      <style>{`
        .risk-pg-split { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr); gap:var(--space-5); align-items:start; }
        .risk-preset-row { display:flex; gap:var(--space-2); overflow-x:auto; padding-bottom:var(--space-2); }
        .risk-preset-row button { flex:0 0 190px; text-align:left; }
        .risk-patient-form { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--space-2); align-items:end; }
        .risk-patient-form label, .risk-control-row label { display:flex; flex-direction:column; gap:var(--space-1); color:var(--c-text-dim); font-size:var(--text-xs); }
        .risk-control-row { display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); }
        .risk-control-row input { accent-color:var(--c-pred-a); }
        .risk-action-row { display:flex; flex-wrap:wrap; gap:var(--space-2); }
        @media (max-width:900px) { .risk-pg-split { grid-template-columns:minmax(0,1fr); } }
        @media (max-width:600px) {
          .risk-patient-form { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .risk-control-row { grid-template-columns:minmax(0,1fr); }
          .risk-preset-row button { flex-basis:160px; }
        }
      `}</style>
      <header>
        <h2 style={{ margin: 0 }}>{t.title}</h2>
        <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-sm)" }}>
          {t.subtitle}
        </p>
      </header>

      <details style={panelStyle}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>{t.examples}</summary>
        <div className="risk-preset-row" role="group" aria-label={t.presetGroup}>
          {RISK_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={activePreset === preset.id}
              style={{
                ...buttonStyle,
                borderColor:
                  activePreset === preset.id
                    ? "var(--c-pred-a)"
                    : "var(--c-border)",
              }}
              onClick={() => loadPreset(preset.id)}
            >
              <strong>{lang === "ko" ? preset.labelKo : preset.label}</strong>
              <span style={{ display: "block", marginTop: "var(--space-1)", color: "var(--c-text-dim)", fontSize: "var(--text-xs)", lineHeight: 1.4 }}>
                {lang === "ko" ? preset.descriptionKo : preset.description}
              </span>
            </button>
          ))}
        </div>
        {selectedPreset ? (
          <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-xs)" }}>
            n={selectedPreset.state.cases.length} · horizon={selectedPreset.state.horizon}y
          </p>
        ) : null}
      </details>

      <div className="risk-pg-split">
        <section style={panelStyle}>
          <span style={{ alignSelf: "flex-start", padding: "var(--space-1) var(--space-2)", border: "1px solid var(--c-pred-a)", borderRadius: "var(--radius-full)", color: "var(--c-pred-a-text)", fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)" }}>
            {t.step(currentStage)}
          </span>
          <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-sm)" }}>
            {currentStage === 1 ? t.first : currentStage === 2 ? t.diversify : t.compare}
          </p>
          <RiskPredictionPlot state={state} />
          <RiskPredictionLegend />
          <div className="risk-patient-form">
            <label>
              {t.eventTime}
              <input style={inputStyle} type="number" min="0.1" step="0.5" value={eventTime} onChange={(event) => setEventTime(Number(event.currentTarget.value))} />
            </label>
            <label>
              {t.observed}
              <select style={inputStyle} value={eventObserved ? "event" : "censored"} onChange={(event) => setEventObserved(event.currentTarget.value === "event")}>
                <option value="event">{t.event}</option>
                <option value="censored">{t.censored}</option>
              </select>
            </label>
            <label>
              {t.riskA}
              <input style={inputStyle} type="number" min="0" max="1" step="0.05" value={riskA} onChange={(event) => setRiskA(Number(event.currentTarget.value))} />
            </label>
            <label>
              {t.riskB}
              <input style={inputStyle} type="number" min="0" max="1" step="0.05" value={riskB} onChange={(event) => setRiskB(Number(event.currentTarget.value))} />
            </label>
          </div>
          <div className="risk-action-row">
            <button type="button" style={buttonStyle} onClick={addPatient}>{t.add}</button>
            <button type="button" style={buttonStyle} disabled={state.cases.length === 0} onClick={() => detach({ ...state, cases: state.cases.slice(0, -1) })}>{t.undo}</button>
            <button type="button" style={buttonStyle} onClick={() => { setState(emptyRiskState()); setActivePreset(""); }}>{t.reset}</button>
          </div>
        </section>

        <section style={panelStyle} aria-live="polite">
          <h3 style={{ margin: 0 }}>{t.metrics}</h3>
          <div className="risk-control-row">
            <label>
              {t.horizon}: {state.horizon.toFixed(1)}y
              <input type="range" min="2" max="10" step="0.5" value={state.horizon} onChange={(event) => detach({ ...state, horizon: Number(event.currentTarget.value) })} />
            </label>
            <label>
              {t.threshold}: {state.threshold.toFixed(2)}
              <input type="range" min="0.1" max="0.8" step="0.05" value={state.threshold} onChange={(event) => detach({ ...state, threshold: Number(event.currentTarget.value) })} />
            </label>
          </div>
          {currentStage < 3 ? (
            <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-sm)" }}>{t.gated}</p>
          ) : (
            <>
              {!seen ? (
                <aside style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", padding: "var(--space-3)", borderLeft: "3px solid var(--c-warn)", background: "var(--c-surface-2)", color: "var(--c-text-dim)", fontSize: "var(--text-sm)" }}>
                  <span>{t.thesis}</span>
                  <button type="button" style={buttonStyle} onClick={markSeen}>{t.dismiss}</button>
                </aside>
              ) : (
                <button type="button" style={buttonStyle} onClick={resetGuide}>{t.showGuide}</button>
              )}
              <DisagreementInsight rows={rows} />
              <MetricTable rows={rows} showRelativeCue showBars compact />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
