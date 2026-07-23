import { useMemo, useState } from "react";
import { synthesisMetricValues } from "../metrics/synthesisComparisonRows";
import { localizedMetricLabel } from "../metrics/metricLabel";
import { FeatureSpaceLegend, FeatureSpacePlot } from "../../topics/synthesis/FeatureSpacePlot";
import { useLang } from "../../i18n/LanguageContext";
import type { MiniSimConfig } from "../../types/topic";
import type { SynthesisComparisonState, Vec2 } from "../../types/engine";

const L = {
  ko: {
    move: "예측 A sample 이동",
    reset: "초기 위치",
    value: "현재 예측 A",
    note: "점 위치가 달라지면 같은 reference에서도 metric의 반응이 달라집니다.",
  },
  en: {
    move: "Move one prediction A sample",
    reset: "Initial position",
    value: "Current prediction A",
    note: "Moving a point changes how the metric responds against the same reference.",
  },
} as const;

const buttonStyle: React.CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  background: "var(--c-surface-2)",
  color: "var(--c-text)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  font: "var(--text-sm) var(--font-ui)",
  cursor: "pointer",
};

function movedState(initial: SynthesisComparisonState): SynthesisComparisonState {
  const samplesA = initial.samplesA.map((point) => [...point] as Vec2);
  if (samplesA.length > 0) {
    samplesA[samplesA.length - 1] = [0.96, 0.08];
  }
  return { ...initial, samplesA };
}

export default function SynthesisMetricSim({ config }: { config: MiniSimConfig }) {
  const { lang } = useLang();
  const t = L[lang];
  const initial = config.initialState.synthesis;
  const [moved, setMoved] = useState(false);
  const state = useMemo(
    () => initial ? (moved ? movedState(initial) : initial) : undefined,
    [initial, moved],
  );
  if (!state) return null;

  const values = synthesisMetricValues(state.reference, state.samplesA, state.k);
  const value = values[config.spotlightMetric as keyof typeof values];
  const fallbackLabels: Record<string, string> = {
    fid: "FID",
    kid: "KID",
    generativePrecision: "Generative Precision",
    generativeRecall: "Generative Recall",
  };
  const label = localizedMetricLabel(
    config.spotlightMetric,
    fallbackLabels[config.spotlightMetric] ?? config.spotlightMetric,
    lang,
  );

  return (
    <div style={{ display: "grid", gap: "var(--space-3)" }}>
      <FeatureSpacePlot state={{ ...state, samplesB: [] }} compact />
      <FeatureSpaceLegend />
      <p style={{ margin: 0, color: "var(--c-text)", fontFamily: "var(--font-mono)" }}>
        {t.value} · {label}: {Number.isFinite(value) ? value.toFixed(3) : "—"}
      </p>
      <p style={{ margin: 0, color: "var(--c-text-dim)", fontSize: "var(--text-xs)" }}>{t.note}</p>
      <button type="button" style={buttonStyle} onClick={() => setMoved((current) => !current)}>
        {moved ? t.reset : t.move}
      </button>
    </div>
  );
}
