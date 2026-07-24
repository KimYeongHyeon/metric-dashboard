import { useMemo, useState } from "react";
import type { MiniSimConfig } from "../../types/topic";
import {
  readerConditionMetrics,
  readerTransitionMetrics,
} from "../../engine/metrics/readerStudy";
import { useLang } from "../../i18n/LanguageContext";
import type { ReaderStudyState } from "../../types/engine";
import ReaderStudyBoard from "../../topics/reader-study/ReaderStudyBoard";
import { cloneReaderStudyState } from "../../topics/reader-study/presets";

const L = {
  ko: {
    toggle: "첫 AI 보조 판정 전환",
    faster: "AI 보조 시간 −5초",
    workload: "AI 보조 workload −5",
    metric: "현재 spotlight",
  },
  en: {
    toggle: "Toggle first assisted decision",
    faster: "AI-assisted time −5 s",
    workload: "AI-assisted workload −5",
    metric: "Current spotlight",
  },
} as const;

function metricValue(state: ReaderStudyState, key: string): string {
  const unaided = readerConditionMetrics(state, "unaided");
  const assisted = readerConditionMetrics(state, "assisted");
  const transition = readerTransitionMetrics(state);
  const values: Record<string, number> = {
    sensitivity: assisted.sensitivity,
    specificity: assisted.specificity,
    correctionRate: transition.correctionRate,
    automationBiasRate: transition.automationBiasRate,
    readingTime: assisted.meanTimeSec,
    kappa: transition.cohenKappa,
    pairedAccuracy: assisted.accuracy - unaided.accuracy,
    workload: assisted.meanWorkload,
  };
  const value = values[key];
  if (!Number.isFinite(value)) return "—";
  if (key === "readingTime") return `${value.toFixed(1)} s`;
  if (key === "workload") return `${value.toFixed(1)} /100`;
  if (key === "kappa" || key === "pairedAccuracy") return value.toFixed(2);
  return `${Math.round(value * 100)}%`;
}

const buttonStyle: React.CSSProperties = {
  padding: "var(--space-2)",
  background: "var(--c-surface-2)",
  color: "var(--c-text)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  font: "inherit",
  cursor: "pointer",
};

export default function ReaderStudyMetricSim({ config }: { config: MiniSimConfig }) {
  const { lang } = useLang();
  const t = L[lang];
  const initial = config.initialState.readerStudy ?? { readings: [] };
  const [state, setState] = useState(() => cloneReaderStudyState(initial));
  const spotlight = useMemo(
    () => metricValue(state, config.spotlightMetric),
    [config.spotlightMetric, state],
  );

  const mutateFirst = (
    change: (reading: ReaderStudyState["readings"][number]) =>
      ReaderStudyState["readings"][number],
  ) => {
    setState({
      readings: state.readings.map((reading, index) =>
        index === 0 ? change(reading) : reading),
    });
  };

  return (
    <div style={{ display: "grid", gap: "var(--space-3)" }}>
      <ReaderStudyBoard state={state} compact />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => mutateFirst((reading) => ({
            ...reading,
            assisted: reading.assisted === "positive" ? "negative" : "positive",
          }))}
        >
          {t.toggle}
        </button>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => mutateFirst((reading) => ({
            ...reading,
            assistedTimeSec: Math.max(1, reading.assistedTimeSec - 5),
          }))}
        >
          {t.faster}
        </button>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => mutateFirst((reading) => ({
            ...reading,
            assistedWorkload: Math.max(0, reading.assistedWorkload - 5),
          }))}
        >
          {t.workload}
        </button>
      </div>
      <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-sm)" }}>
        {t.metric}: <strong style={{ color: "var(--c-pred-b-text)", fontFamily: "var(--font-mono)" }}>
          {spotlight}
        </strong>
      </p>
    </div>
  );
}
