import { useMemo, useState } from "react";
import type { MiniSimConfig } from "../../types/topic";
import { MetricTable } from "../../components/MetricTable";
import { useLang } from "../../i18n/LanguageContext";
import { riskComparisonRows } from "./comparisonRows";
import {
  RiskPredictionLegend,
  RiskPredictionPlot,
} from "./RiskPredictionPlot";

const L = {
  ko: {
    horizon: "평가 horizon",
    threshold: "action threshold",
    note:
      "horizon과 threshold를 움직이면 비교 가능한 환자와 임상 decision 기준이 함께 바뀝니다.",
  },
  en: {
    horizon: "Evaluation horizon",
    threshold: "Action threshold",
    note:
      "Changing the horizon and threshold changes the comparable patients and the clinical action rule.",
  },
} as const;

export default function RiskMetricSim({
  config,
}: {
  readonly config: MiniSimConfig;
}) {
  const { lang } = useLang();
  const t = L[lang];
  const initial = config.initialState.riskPrediction;
  const [horizon, setHorizon] = useState(initial?.horizon ?? 5);
  const [threshold, setThreshold] = useState(initial?.threshold ?? 0.3);
  const state = useMemo(
    () => ({
      cases: initial?.cases ?? [],
      horizon,
      threshold,
    }),
    [horizon, initial?.cases, threshold],
  );
  const rows = riskComparisonRows(state);
  const spotlight = rows.find((row) => row.key === config.spotlightMetric);

  return (
    <div className="risk-mini-sim">
      <div className="risk-mini-controls">
        <label>
          {t.horizon}: {horizon.toFixed(1)}y
          <input
            aria-label={t.horizon}
            type="range"
            min="2"
            max="9"
            step="0.5"
            value={horizon}
            onChange={(event) => setHorizon(Number(event.currentTarget.value))}
          />
        </label>
        <label>
          {t.threshold}: {threshold.toFixed(2)}
          <input
            aria-label={t.threshold}
            type="range"
            min="0.1"
            max="0.8"
            step="0.05"
            value={threshold}
            onChange={(event) => setThreshold(Number(event.currentTarget.value))}
          />
        </label>
      </div>
      <RiskPredictionPlot state={state} compact />
      <RiskPredictionLegend />
      {spotlight ? (
        <MetricTable rows={[spotlight]} showRelativeCue showBars compact />
      ) : null}
      <p>{t.note}</p>
      <style>{`
        .risk-mini-sim { display:flex; flex-direction:column; gap:var(--space-3); min-width:0; }
        .risk-mini-controls { display:flex; flex-wrap:wrap; gap:var(--space-4); }
        .risk-mini-controls label { display:flex; flex:1 1 190px; flex-direction:column; gap:var(--space-1); color:var(--c-text-dim); font:var(--text-xs) var(--font-ui); }
        .risk-mini-controls input { accent-color:var(--c-pred-a); }
        .risk-mini-sim p { margin:0; color:var(--c-text-dim); font:var(--text-xs) var(--font-ui); line-height:1.5; }
      `}</style>
    </div>
  );
}
