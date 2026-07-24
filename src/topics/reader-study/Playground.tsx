import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { MetricTable } from "../../components/MetricTable";
import { useFirstVisit } from "../../components/useFirstVisit";
import {
  readerCaseCounts,
  readerTransitionMetrics,
} from "../../engine/metrics/readerStudy";
import { useLang } from "../../i18n/LanguageContext";
import type {
  BinaryClass,
  ReaderStudyReading,
  ReaderStudyState,
} from "../../types/engine";
import { readerStudyComparisonRows } from "./comparisonRows";
import {
  cloneReaderStudyState,
  READER_STUDY_PRESETS,
} from "./presets";
import ReaderStudyBoard from "./ReaderStudyBoard";

const GUIDE_KEY = "md-reader-study-playground-guide-seen";

const L = {
  ko: {
    title: "Reader×Case 관측을 직접 구성하세요",
    subtitle:
      "한 행은 한 판독자가 한 증례를 AI 없이 본 결과와 AI 보조 후 결과를 짝지은 관측입니다.",
    step1: "STEP 1/3 · 첫 관측의 정답·AI·두 판정을 정하세요.",
    step2: "STEP 2/3 · 관측을 더하고 단독/AI 보조 판정을 편집하세요.",
    compare: "COMPARE · metric마다 어느 조건이 앞서는지 확인하세요.",
    examples: "예시 불러오기",
    presets: "Reader Test preset",
    add: "관측 추가",
    reset: "빈 상태로 초기화",
    draft: "새 관측",
    actual: "정답",
    ai: "AI 판정",
    unaided: "단독 판정",
    assisted: "AI 보조 판정",
    positive: "양성",
    negative: "음성",
    metrics: "실시간 조건 비교",
    transition: "전환 지표",
    corrected: "교정된 오류",
    induced: "새로 생긴 오류",
    correctionRate: "오류 교정률",
    automationBias: "Automation-bias rate",
    acceptance: "AI 수용률",
    kappa: "Reader–AI κ",
    sample: "표본",
    thesis:
      "같은 AI 보조 조건도 민감도, 특이도, 판독시간, workload 중 무엇을 읽는지에 따라 단독 판독과의 비교가 달라질 수 있습니다.",
    dismiss: "닫기",
    waiting: "관측 4개부터 조건 비교표가 열립니다.",
  },
  en: {
    title: "Build reader-by-case observations",
    subtitle:
      "Each row pairs one reader's unaided decision with the decision after AI assistance on the same case.",
    step1: "STEP 1/3 · Set truth, AI, and both decisions for the first observation.",
    step2: "STEP 2/3 · Add observations and edit unaided/AI-assisted decisions.",
    compare: "COMPARE · See which condition leads for each metric.",
    examples: "Load an example",
    presets: "Reader Test presets",
    add: "Add observation",
    reset: "Reset to empty",
    draft: "New observation",
    actual: "Truth",
    ai: "AI decision",
    unaided: "Unaided decision",
    assisted: "AI-assisted decision",
    positive: "positive",
    negative: "negative",
    metrics: "Live condition comparison",
    transition: "Transition metrics",
    corrected: "Corrected errors",
    induced: "Induced errors",
    correctionRate: "Error-correction rate",
    automationBias: "Automation-bias rate",
    acceptance: "AI acceptance rate",
    kappa: "Reader–AI κ",
    sample: "Sample",
    thesis:
      "The same assisted condition can compare differently with unaided reading depending on whether sensitivity, specificity, reading time, or workload is measured.",
    dismiss: "Dismiss",
    waiting: "Add four observations to unlock the condition comparison.",
  },
} as const;

const emptyState = (): ReaderStudyState => ({ readings: [] });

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
  padding: "var(--space-4)",
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: "var(--text-lg)",
};

const noteStyle: CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-sm)",
  lineHeight: 1.55,
};

const buttonStyle: CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  background: "var(--c-surface-2)",
  color: "var(--c-text)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  font: "inherit",
  cursor: "pointer",
};

const activeButtonStyle: CSSProperties = {
  ...buttonStyle,
  border: "1px solid var(--c-pred-a)",
  color: "var(--c-pred-a-text)",
};

function toggle(value: BinaryClass): BinaryClass {
  return value === "positive" ? "negative" : "positive";
}

function rate(value: number): string {
  return Number.isFinite(value) ? `${Math.round(value * 100)}%` : "—";
}

export default function ReaderStudyPlayground() {
  const { lang } = useLang();
  const t = L[lang];
  const [state, setState] = useState<ReaderStudyState>(emptyState);
  const [activePresetId, setActivePresetId] = useState("");
  const [draft, setDraft] = useState({
    actual: "positive" as BinaryClass,
    ai: "positive" as BinaryClass,
    unaided: "negative" as BinaryClass,
    assisted: "positive" as BinaryClass,
  });
  const { seen, markSeen } = useFirstVisit(GUIDE_KEY);
  const ready = state.readings.length >= 4;
  const transition = useMemo(() => readerTransitionMetrics(state), [state]);
  const counts = useMemo(() => readerCaseCounts(state), [state]);
  const rows = ready ? readerStudyComparisonRows(state) : [];

  const mutate = (next: ReaderStudyState) => {
    setState(cloneReaderStudyState(next));
    setActivePresetId("");
  };

  const addReading = () => {
    const index = state.readings.length;
    const reading: ReaderStudyReading = {
      readerId: `R${Math.floor(index / 4) + 1}`,
      caseId: `C${(index % 4) + 1}`,
      ...draft,
      unaidedTimeSec: 50,
      assistedTimeSec: 35,
      unaidedWorkload: 60,
      assistedWorkload: 45,
    };
    mutate({ readings: [...state.readings, reading] });
  };

  return (
    <main style={pageStyle}>
      <style>{`
        .reader-pg-split { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(330px,.85fr); gap:var(--space-5); align-items:start; }
        .reader-preset-row { display:grid; grid-template-columns:repeat(4,minmax(145px,1fr)); gap:var(--space-2); margin-top:var(--space-3); }
        .reader-draft-row { display:flex; flex-wrap:wrap; gap:var(--space-3); align-items:flex-end; }
        .reader-transition-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:var(--space-2); }
        @media (max-width:900px) {
          .reader-pg-split { grid-template-columns:minmax(0,1fr); }
          .reader-preset-row { grid-template-columns:repeat(2,minmax(0,1fr)); }
        }
        @media (max-width:520px) {
          .reader-preset-row, .reader-transition-grid { grid-template-columns:minmax(0,1fr); }
        }
      `}</style>
      <header>
        <h2 style={headingStyle}>{t.title}</h2>
        <p style={noteStyle}>{t.subtitle}</p>
      </header>

      <details style={panelStyle}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>{t.examples}</summary>
        <div className="reader-preset-row" role="group" aria-label={t.presets}>
          {READER_STUDY_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={activePresetId === preset.id}
              style={activePresetId === preset.id ? activeButtonStyle : buttonStyle}
              onClick={() => {
                setState(cloneReaderStudyState(preset.state.readerStudy!));
                setActivePresetId(preset.id);
              }}
            >
              <strong>{lang === "ko" ? preset.labelKo : preset.label}</strong>
              <br />
              <span style={{ ...noteStyle, fontSize: "var(--text-xs)" }}>
                {lang === "ko" ? preset.descriptionKo : preset.description}
              </span>
            </button>
          ))}
        </div>
      </details>

      <span
        style={{
          alignSelf: "flex-start",
          padding: "var(--space-1) var(--space-3)",
          background: "var(--c-surface-2)",
          border: "1px solid var(--c-border)",
          borderRadius: "var(--radius-sm)",
          font: "700 var(--text-xs) var(--font-mono)",
        }}
      >
        {state.readings.length === 0 ? t.step1 : ready ? t.compare : t.step2}
      </span>

      <section style={panelStyle}>
        <h3 style={headingStyle}>{t.draft}</h3>
        <div className="reader-draft-row">
          {(["actual", "ai", "unaided", "assisted"] as const).map((field) => (
            <label key={field} style={{ display: "grid", gap: "var(--space-1)" }}>
              <span style={{ color: "var(--c-text-dim)", fontSize: "var(--text-xs)" }}>
                {t[field]}
              </span>
              <button
                type="button"
                style={buttonStyle}
                onClick={() => setDraft({ ...draft, [field]: toggle(draft[field]) })}
              >
                {draft[field] === "positive" ? t.positive : t.negative}
              </button>
            </label>
          ))}
          <button type="button" style={buttonStyle} onClick={addReading}>{t.add}</button>
          <button
            type="button"
            style={buttonStyle}
            onClick={() => {
              setState(emptyState());
              setActivePresetId("");
            }}
          >
            {t.reset}
          </button>
        </div>
      </section>

      <div className="reader-pg-split">
        <section style={panelStyle}>
          <ReaderStudyBoard state={state} onChange={mutate} />
        </section>
        <aside style={panelStyle}>
          <h3 style={headingStyle}>{t.metrics}</h3>
          {ready ? (
            <MetricTable
              rows={rows}
              aLabel={t.unaided}
              bLabel={t.assisted}
              showBars
              showRelativeCue
            />
          ) : (
            <p style={noteStyle}>{t.waiting}</p>
          )}
          <h3 style={headingStyle}>{t.transition}</h3>
          <div className="reader-transition-grid">
            {[
              [t.corrected, transition.corrected],
              [t.induced, transition.inducedErrors],
              [t.correctionRate, rate(transition.correctionRate)],
              [t.automationBias, rate(transition.automationBiasRate)],
              [t.acceptance, rate(transition.acceptanceRate)],
              [t.kappa, Number.isFinite(transition.cohenKappa)
                ? transition.cohenKappa.toFixed(2)
                : "—"],
            ].map(([label, value]) => (
              <div key={String(label)} style={{ padding: "var(--space-2)", background: "var(--c-surface-2)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ color: "var(--c-text-dim)", fontSize: "var(--text-xs)" }}>{label}</div>
                <strong style={{ fontFamily: "var(--font-mono)" }}>{value}</strong>
              </div>
            ))}
          </div>
          <p style={noteStyle}>
            {t.sample}: {counts.readers} readers · {counts.cases} cases · {counts.observations} observations
          </p>
        </aside>
      </div>

      {!seen && ready && (
        <div
          role="note"
          style={{
            display: "flex",
            gap: "var(--space-3)",
            alignItems: "flex-start",
            padding: "var(--space-3)",
            color: "var(--text-brand-primary)",
            background: "var(--bg-brand-primary)",
            border: "1px solid var(--border-brand)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <span style={{ flex: 1 }}>{t.thesis}</span>
          <button type="button" style={buttonStyle} onClick={markSeen}>{t.dismiss}</button>
        </div>
      )}
    </main>
  );
}
