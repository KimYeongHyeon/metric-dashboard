import type { ReactNode } from "react";
import {
  brierContributions,
  brierScore,
  calibrationPoints,
  concordanceIndex,
  constantHazardRisk,
  decisionCurve,
  integratedBrierScore,
  outcomeAtHorizon,
  riskMetricValues,
  riskScore,
  rocCurveAtHorizon,
  timeDependentAuc,
} from "../../engine/metrics/riskPrediction";
import { useLang } from "../../i18n/LanguageContext";
import type { RiskModel, RocPoint } from "../../engine/metrics/riskPrediction";
import type { RiskPredictionState } from "../../types/engine";
import { RISK_PRESETS } from "../../topics/risk-prediction/presets";

const WIDTH = 560;
const HEIGHT = 240;
const PLOT = { left: 58, right: 536, top: 18, bottom: 194 };
const TICKS = [0, 0.25, 0.5, 0.75, 1] as const;

const FIGURE_CSS = `
  .risk-native-figure {
    display:flex;
    flex-direction:column;
    gap:var(--space-2);
    width:100%;
    min-width:0;
  }
  .risk-native-svg {
    display:block;
    width:100%;
    height:auto;
    aspect-ratio:${WIDTH} / ${HEIGHT};
    overflow:visible;
    font-family:var(--font-ui);
    font-size:var(--text-sm);
  }
  .risk-native-svg .mono { font-family:var(--font-mono); }
  .risk-native-legend {
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    gap:var(--space-2) var(--space-4);
    color:var(--c-text-dim);
    font-family:var(--font-ui);
    font-size:var(--text-xs);
    line-height:1.35;
  }
  .risk-native-legend-item {
    display:inline-flex;
    align-items:center;
    gap:var(--space-2);
    min-width:0;
  }
  .risk-native-legend-mark {
    width:18px;
    height:3px;
    border-radius:999px;
    flex:none;
  }
  @media (max-width: 520px) {
    .risk-native-svg { font-size:18px; }
    .risk-native-legend { gap:var(--space-2) var(--space-3); }
    [data-risk-figure="c-index"] .risk-mobile-optional { display:none; }
  }
`;

const L = {
  ko: {
    modelA: "비교 A",
    modelB: "비교 B",
    observed: "관측",
    event: "event",
    censored: "censored",
    chance: "무작위 기준",
    predicted: "예측 확률",
    observedRate: "관측 빈도",
    falsePositiveRate: "False positive rate",
    truePositiveRate: "True positive rate",
    time: "시간 (년)",
    risk: "예측 risk",
    squaredError: "개별 제곱 오차",
    brier: "Brier score",
    treatAll: "treat-all",
    treatNone: "treat-none",
    threshold: "threshold probability",
    netBenefit: "net benefit",
    calibrationGap: "|평균 예측 − 관측률|",
    pooled: "전체",
    siteA: "Site A",
    siteB: "Site B",
    aurocAria:
      "동일 환자 자료에서 비교 A와 비교 B의 ROC 곡선과 horizon AUROC를 공통 축으로 비교",
    cIndexAria:
      "event가 더 이른 두 환자의 실제 시간과 두 예측의 risk 순서를 공통 척도로 비교",
    timeAucAria:
      "평가 horizon 변화에 따른 비교 A와 비교 B의 time-dependent AUC",
    calibrationAria:
      "비교 A와 비교 B의 예측 확률과 관측 빈도를 완전 일치선과 비교",
    brierAria:
      "동일 환자별 비교 A와 비교 B의 제곱 오차와 평균 Brier score",
    ibsAria:
      "여러 horizon에서 계산한 비교 A와 비교 B의 Brier score와 integrated Brier score",
    dcaAria:
      "threshold별 비교 A, 비교 B, treat-all, treat-none의 net benefit",
    guardrailAria:
      "전체 cohort와 Site A, Site B에서 비교 A와 비교 B의 calibration gap",
    excluded: (id: string, time: number, horizon: number) =>
      `${id} · ${time}y censor < ${horizon}y horizon → label unknown, 제외`,
  },
  en: {
    modelA: "Comparison A",
    modelB: "Comparison B",
    observed: "Observed",
    event: "event",
    censored: "censored",
    chance: "Chance line",
    predicted: "Predicted probability",
    observedRate: "Observed frequency",
    falsePositiveRate: "False positive rate",
    truePositiveRate: "True positive rate",
    time: "Time (years)",
    risk: "Predicted risk",
    squaredError: "Per-patient squared error",
    brier: "Brier score",
    treatAll: "treat-all",
    treatNone: "treat-none",
    threshold: "Threshold probability",
    netBenefit: "Net benefit",
    calibrationGap: "|mean prediction − event rate|",
    pooled: "Pooled",
    siteA: "Site A",
    siteB: "Site B",
    aurocAria:
      "ROC curves and horizon AUROC for comparisons A and B on the same patients and axes",
    cIndexAria:
      "Observed times and risk ordering for two patients with different event times",
    timeAucAria:
      "Time-dependent AUC for comparisons A and B as the evaluation horizon changes",
    calibrationAria:
      "Predicted probabilities and observed frequencies for comparisons A and B against perfect alignment",
    brierAria:
      "Per-patient squared errors and mean Brier scores for comparisons A and B",
    ibsAria:
      "Brier scores across horizons and integrated Brier scores for comparisons A and B",
    dcaAria:
      "Net benefit for comparisons A and B, treat-all, and treat-none across thresholds",
    guardrailAria:
      "Calibration gaps for comparisons A and B in the pooled cohort, Site A, and Site B",
    excluded: (id: string, time: number, horizon: number) =>
      `${id} · censored at ${time}y before ${horizon}y → label unknown, excluded`,
  },
} as const;

const rankingState = presetState("ranking-vs-calibration");
const subgroupState = presetState("subgroup-shift");
const thresholdState = presetState("threshold-utility");

function presetState(id: string): RiskPredictionState {
  const preset = RISK_PRESETS.find((candidate) => candidate.id === id);
  if (!preset) throw new Error(`Missing risk preset: ${id}`);
  return preset.state;
}

function x01(value: number): number {
  return PLOT.left + value * (PLOT.right - PLOT.left);
}

function y01(value: number): number {
  return PLOT.bottom - value * (PLOT.bottom - PLOT.top);
}

function format(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

function pointsPath<T>(
  values: readonly T[],
  x: (value: T) => number,
  y: (value: T) => number,
): string {
  return values
    .map((value, index) => `${index === 0 ? "M" : "L"} ${x(value)} ${y(value)}`)
    .join(" ");
}

function Legend({
  items,
}: {
  readonly items: readonly {
    label: string;
    color: string;
    dashed?: boolean;
  }[];
}) {
  return (
    <div className="risk-native-legend" aria-hidden="true">
      {items.map((item) => (
        <span className="risk-native-legend-item" key={item.label}>
          <span
            className="risk-native-legend-mark"
            style={{
              background: item.dashed ? "transparent" : item.color,
              borderTop: item.dashed ? `2px dashed ${item.color}` : undefined,
            }}
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}

function NativeFigure({
  name,
  aria,
  legend,
  children,
}: {
  readonly name: string;
  readonly aria: string;
  readonly legend: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <div className="risk-native-figure" data-risk-figure={name}>
      <style>{FIGURE_CSS}</style>
      <svg
        className="risk-native-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={aria}
        preserveAspectRatio="xMidYMid meet"
      >
        {children}
      </svg>
      {legend}
    </div>
  );
}

function UnitAxes({
  xLabel,
  yLabel,
}: {
  readonly xLabel: string;
  readonly yLabel: string;
}) {
  return (
    <g>
      {TICKS.map((tick) => (
        <g key={tick}>
          <line
            x1={x01(tick)}
            x2={x01(tick)}
            y1={PLOT.top}
            y2={PLOT.bottom}
            stroke="var(--c-border)"
            strokeWidth="1"
          />
          <line
            x1={PLOT.left}
            x2={PLOT.right}
            y1={y01(tick)}
            y2={y01(tick)}
            stroke="var(--c-border)"
            strokeWidth="1"
          />
          <text
            className="mono"
            x={x01(tick)}
            y={PLOT.bottom + 18}
            textAnchor="middle"
            fill="var(--c-text-dim)"
          >
            {tick.toFixed(2)}
          </text>
          <text
            className="mono"
            x={PLOT.left - 10}
            y={y01(tick) + 5}
            textAnchor="end"
            fill="var(--c-text-dim)"
          >
            {tick.toFixed(2)}
          </text>
        </g>
      ))}
      <line
        x1={PLOT.left}
        x2={PLOT.right}
        y1={PLOT.bottom}
        y2={PLOT.bottom}
        stroke="var(--c-text-dim)"
      />
      <line
        x1={PLOT.left}
        x2={PLOT.left}
        y1={PLOT.top}
        y2={PLOT.bottom}
        stroke="var(--c-text-dim)"
      />
      <text
        x={(PLOT.left + PLOT.right) / 2}
        y={HEIGHT - 4}
        textAnchor="middle"
        fill="var(--c-text-dim)"
      >
        {xLabel}
      </text>
      <text
        transform={`translate(15 ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`}
        textAnchor="middle"
        fill="var(--c-text-dim)"
      >
        {yLabel}
      </text>
    </g>
  );
}

function Curve({
  path,
  color,
  dashed = false,
}: {
  readonly path: string;
  readonly color: string;
  readonly dashed?: boolean;
}) {
  return (
    <path
      d={path}
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dashed ? "7 5" : undefined}
      vectorEffect="non-scaling-stroke"
    />
  );
}

function rocPath(points: readonly RocPoint[]): string {
  return pointsPath(points, (point) => x01(point.falsePositiveRate), (point) =>
    y01(point.truePositiveRate),
  );
}

export function RiskAurocFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const a = rocCurveAtHorizon(thresholdState.cases, "A", thresholdState.horizon);
  const b = rocCurveAtHorizon(thresholdState.cases, "B", thresholdState.horizon);
  const aucA = timeDependentAuc(thresholdState.cases, "A", thresholdState.horizon);
  const aucB = timeDependentAuc(thresholdState.cases, "B", thresholdState.horizon);
  return (
    <NativeFigure
      name="auroc"
      aria={t.aurocAria}
      legend={
        <Legend
          items={[
            { label: `${t.modelA} · AUROC ${format(aucA)}`, color: "var(--c-pred-a)" },
            { label: `${t.modelB} · AUROC ${format(aucB)}`, color: "var(--c-pred-b)" },
            { label: t.chance, color: "var(--c-text-dim)", dashed: true },
          ]}
        />
      }
    >
      <UnitAxes xLabel={t.falsePositiveRate} yLabel={t.truePositiveRate} />
      <Curve path={`M ${x01(0)} ${y01(0)} L ${x01(1)} ${y01(1)}`} color="var(--c-text-dim)" dashed />
      <Curve path={rocPath(a)} color="var(--c-pred-a)" />
      <Curve path={rocPath(b)} color="var(--c-pred-b)" />
    </NativeFigure>
  );
}

export function RiskCIndexFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const earlier = rankingState.cases[1]!;
  const later = rankingState.cases[2]!;
  const maxTime = Math.max(...rankingState.cases.map((case_) => case_.eventTime));
  const timeX = (time: number) => 78 + (time / maxTime) * 190;
  const riskX = (value: number) => 330 + value * 190;
  const rows = [
    { case_: earlier, y: 62 },
    { case_: later, y: 126 },
  ];
  const cA = concordanceIndex(rankingState.cases, "A");
  const cB = concordanceIndex(rankingState.cases, "B");
  return (
    <NativeFigure
      name="c-index"
      aria={t.cIndexAria}
      legend={
        <Legend
          items={[
            { label: t.observed, color: "var(--c-gt)" },
            { label: `${t.modelA} · C ${format(cA)}`, color: "var(--c-pred-a)" },
            { label: `${t.modelB} · C ${format(cB)}`, color: "var(--c-pred-b)" },
          ]}
        />
      }
    >
      <text x="173" y="22" textAnchor="middle" fill="var(--c-text-dim)">{t.time}</text>
      <text x="425" y="22" textAnchor="middle" fill="var(--c-text-dim)">{t.risk}</text>
      {[0, 5, 10].map((tick) => (
        <g key={`time-${tick}`}>
          <line x1={timeX(tick)} x2={timeX(tick)} y1="32" y2="154" stroke="var(--c-border)" />
          <text className="mono" x={timeX(tick)} y="174" textAnchor="middle" fill="var(--c-text-dim)">{tick}</text>
        </g>
      ))}
      {TICKS.map((tick) => (
        <g
          key={`risk-${tick}`}
          className={tick === 0.25 || tick === 0.75 ? "risk-mobile-optional" : undefined}
        >
          <line x1={riskX(tick)} x2={riskX(tick)} y1="32" y2="154" stroke="var(--c-border)" />
          <text className="mono" x={riskX(tick)} y="174" textAnchor="middle" fill="var(--c-text-dim)">{tick.toFixed(2)}</text>
        </g>
      ))}
      {rows.map(({ case_, y }) => (
        <g key={case_.id}>
          <text x="20" y={y + 5} fill="var(--c-text)">{case_.id}</text>
          <line x1={timeX(0)} x2={timeX(maxTime)} y1={y} y2={y} stroke="var(--c-border)" />
          <circle cx={timeX(case_.eventTime)} cy={y} r="6" fill="var(--c-gt)" />
          <text className="mono" x={timeX(case_.eventTime)} y={y - 12} textAnchor="middle" fill="var(--c-gt-text)">
            {case_.eventTime}y
          </text>
          <line x1={riskX(0)} x2={riskX(1)} y1={y} y2={y} stroke="var(--c-border)" />
          <circle cx={riskX(riskScore(case_, "A"))} cy={y - 6} r="6" fill="var(--c-pred-a)" />
          <circle cx={riskX(riskScore(case_, "B"))} cy={y + 6} r="6" fill="var(--c-pred-b)" />
        </g>
      ))}
      <text x="20" y="218" fill="var(--c-text-dim)">
        {earlier.id}: {t.event} {earlier.eventTime}y → {later.id}: {t.event} {later.eventTime}y
      </text>
    </NativeFigure>
  );
}

export function RiskTimeAucFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const horizons = [2, 3, 4, 5, 6, 7, 8, 9];
  const series = (model: RiskModel) =>
    horizons.flatMap((horizon) => {
      const value = timeDependentAuc(rankingState.cases, model, horizon);
      return Number.isFinite(value) ? [{ horizon, value }] : [];
    });
  const a = series("A");
  const b = series("B");
  const minHorizon = horizons[0]!;
  const maxHorizon = horizons.at(-1)!;
  const x = (value: number) =>
    PLOT.left + ((value - minHorizon) / (maxHorizon - minHorizon)) * (PLOT.right - PLOT.left);
  return (
    <NativeFigure
      name="time-auc"
      aria={t.timeAucAria}
      legend={
        <Legend items={[
          { label: t.modelA, color: "var(--c-pred-a)" },
          { label: t.modelB, color: "var(--c-pred-b)" },
        ]} />
      }
    >
      {TICKS.map((tick) => (
        <g key={tick}>
          <line x1={PLOT.left} x2={PLOT.right} y1={y01(tick)} y2={y01(tick)} stroke="var(--c-border)" />
          <text className="mono" x={PLOT.left - 10} y={y01(tick) + 5} textAnchor="end" fill="var(--c-text-dim)">{tick.toFixed(2)}</text>
        </g>
      ))}
      {horizons.map((horizon) => (
        <g key={horizon}>
          <line x1={x(horizon)} x2={x(horizon)} y1={PLOT.top} y2={PLOT.bottom} stroke="var(--c-border)" />
          <text className="mono" x={x(horizon)} y={PLOT.bottom + 18} textAnchor="middle" fill="var(--c-text-dim)">{horizon}</text>
        </g>
      ))}
      <Curve path={pointsPath(a, (point) => x(point.horizon), (point) => y01(point.value))} color="var(--c-pred-a)" />
      <Curve path={pointsPath(b, (point) => x(point.horizon), (point) => y01(point.value))} color="var(--c-pred-b)" />
      {a.map((point) => <circle key={`a-${point.horizon}`} cx={x(point.horizon)} cy={y01(point.value)} r="4" fill="var(--c-pred-a)" />)}
      {b.map((point) => <circle key={`b-${point.horizon}`} cx={x(point.horizon)} cy={y01(point.value)} r="4" fill="var(--c-pred-b)" />)}
      <text x={(PLOT.left + PLOT.right) / 2} y={HEIGHT - 4} textAnchor="middle" fill="var(--c-text-dim)">{t.time}</text>
      <text transform={`translate(15 ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`} textAnchor="middle" fill="var(--c-text-dim)">AUC(t)</text>
    </NativeFigure>
  );
}

export function RiskCalibrationFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const a = calibrationPoints(rankingState.cases, "A", rankingState.horizon, 4);
  const b = calibrationPoints(rankingState.cases, "B", rankingState.horizon, 4);
  const valuesA = riskMetricValues(rankingState, "A");
  const valuesB = riskMetricValues(rankingState, "B");
  return (
    <NativeFigure
      name="calibration"
      aria={t.calibrationAria}
      legend={
        <Legend items={[
          { label: t.observed, color: "var(--c-gt)" },
          { label: `${t.modelA} · Δ ${format(valuesA.calibrationGap)}`, color: "var(--c-pred-a)" },
          { label: `${t.modelB} · Δ ${format(valuesB.calibrationGap)}`, color: "var(--c-pred-b)" },
        ]} />
      }
    >
      <UnitAxes xLabel={t.predicted} yLabel={t.observedRate} />
      <Curve path={`M ${x01(0)} ${y01(0)} L ${x01(1)} ${y01(1)}`} color="var(--c-gt)" dashed />
      <Curve path={pointsPath(a, (point) => x01(point.predicted), (point) => y01(point.observed))} color="var(--c-pred-a)" />
      <Curve path={pointsPath(b, (point) => x01(point.predicted), (point) => y01(point.observed))} color="var(--c-pred-b)" />
      {a.map((point) => <circle key={`a-${point.predicted}`} cx={x01(point.predicted)} cy={y01(point.observed)} r={4 + point.count} fill="var(--c-pred-a)" />)}
      {b.map((point) => <circle key={`b-${point.predicted}`} cx={x01(point.predicted)} cy={y01(point.observed)} r={4 + point.count} fill="var(--c-pred-b)" />)}
    </NativeFigure>
  );
}

export function RiskBrierFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const a = brierContributions(rankingState.cases, "A", rankingState.horizon);
  const b = brierContributions(rankingState.cases, "B", rankingState.horizon);
  const excluded = rankingState.cases.filter(
    (case_) => outcomeAtHorizon(case_, rankingState.horizon) === undefined,
  );
  const rowHeight = 21;
  const barX = 82;
  const barWidth = 440;
  return (
    <NativeFigure
      name="brier"
      aria={t.brierAria}
      legend={
        <Legend items={[
          { label: `${t.modelA} · ${t.brier} ${format(brierScore(rankingState.cases, "A", rankingState.horizon), 3)}`, color: "var(--c-pred-a)" },
          { label: `${t.modelB} · ${t.brier} ${format(brierScore(rankingState.cases, "B", rankingState.horizon), 3)}`, color: "var(--c-pred-b)" },
        ]} />
      }
    >
      {[0, 0.5, 1].map((tick) => (
        <g key={tick}>
          <line x1={barX + tick * barWidth} x2={barX + tick * barWidth} y1="18" y2="178" stroke="var(--c-border)" />
          <text className="mono" x={barX + tick * barWidth} y="198" textAnchor="middle" fill="var(--c-text-dim)">{tick.toFixed(1)}</text>
        </g>
      ))}
      {a.map((item, index) => {
        const other = b[index];
        const y = 28 + index * rowHeight;
        return (
          <g key={item.id}>
            <text x="18" y={y + 5} fill="var(--c-text)">{item.id}</text>
            <rect x={barX} y={y - 7} width={item.squaredError * barWidth} height="6" rx="3" fill="var(--c-pred-a)" />
            {other ? <rect x={barX} y={y + 2} width={other.squaredError * barWidth} height="6" rx="3" fill="var(--c-pred-b)" /> : null}
          </g>
        );
      })}
      {excluded.map((case_) => (
        <text key={case_.id} x="18" y="176" fill="var(--c-text-dim)">
          {t.excluded(case_.id, case_.eventTime, rankingState.horizon)}
        </text>
      ))}
      <text x={(barX + barX + barWidth) / 2} y="226" textAnchor="middle" fill="var(--c-text-dim)">{t.squaredError}</text>
    </NativeFigure>
  );
}

export function RiskIbsFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const times = [1.25, 2.5, 3.75, 5];
  const series = (model: RiskModel) =>
    times.map((time) => ({
      time,
      value: brierScore(rankingState.cases, model, time, (case_, currentTime) =>
        constantHazardRisk(riskScore(case_, model), currentTime, rankingState.horizon),
      ),
    }));
  const a = series("A");
  const b = series("B");
  const x = (time: number) => PLOT.left + (time / rankingState.horizon) * (PLOT.right - PLOT.left);
  const yMax = 0.5;
  const y = (value: number) => PLOT.bottom - (value / yMax) * (PLOT.bottom - PLOT.top);
  return (
    <NativeFigure
      name="ibs"
      aria={t.ibsAria}
      legend={
        <Legend items={[
          { label: `${t.modelA} · IBS ${format(integratedBrierScore(rankingState.cases, "A", rankingState.horizon), 3)}`, color: "var(--c-pred-a)" },
          { label: `${t.modelB} · IBS ${format(integratedBrierScore(rankingState.cases, "B", rankingState.horizon), 3)}`, color: "var(--c-pred-b)" },
        ]} />
      }
    >
      {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((tick) => (
        <g key={tick}>
          <line x1={PLOT.left} x2={PLOT.right} y1={y(tick)} y2={y(tick)} stroke="var(--c-border)" />
          <text className="mono" x={PLOT.left - 10} y={y(tick) + 5} textAnchor="end" fill="var(--c-text-dim)">{tick.toFixed(1)}</text>
        </g>
      ))}
      {times.map((time) => (
        <g key={time}>
          <line x1={x(time)} x2={x(time)} y1={PLOT.top} y2={PLOT.bottom} stroke="var(--c-border)" />
          <text className="mono" x={x(time)} y={PLOT.bottom + 18} textAnchor="middle" fill="var(--c-text-dim)">{time.toFixed(2)}</text>
        </g>
      ))}
      <Curve path={pointsPath(a, (point) => x(point.time), (point) => y(point.value))} color="var(--c-pred-a)" />
      <Curve path={pointsPath(b, (point) => x(point.time), (point) => y(point.value))} color="var(--c-pred-b)" />
      {a.map((point) => <circle key={`a-${point.time}`} cx={x(point.time)} cy={y(point.value)} r="4" fill="var(--c-pred-a)" />)}
      {b.map((point) => <circle key={`b-${point.time}`} cx={x(point.time)} cy={y(point.value)} r="4" fill="var(--c-pred-b)" />)}
      <text x={(PLOT.left + PLOT.right) / 2} y={HEIGHT - 4} textAnchor="middle" fill="var(--c-text-dim)">{t.time}</text>
      <text transform={`translate(15 ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`} textAnchor="middle" fill="var(--c-text-dim)">BS(t)</text>
    </NativeFigure>
  );
}

export function RiskDcaFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const thresholds = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6];
  const a = decisionCurve(rankingState.cases, "A", rankingState.horizon, thresholds);
  const b = decisionCurve(rankingState.cases, "B", rankingState.horizon, thresholds);
  const allValues = [...a.flatMap((point) => [point.model, point.treatAll, 0]), ...b.map((point) => point.model)];
  const yMin = Math.floor((Math.min(...allValues) - 0.05) * 10) / 10;
  const yMax = Math.ceil((Math.max(...allValues) + 0.05) * 10) / 10;
  const x = (threshold: number) => PLOT.left + ((threshold - 0.1) / 0.5) * (PLOT.right - PLOT.left);
  const y = (value: number) => PLOT.bottom - ((value - yMin) / (yMax - yMin)) * (PLOT.bottom - PLOT.top);
  const yTicks = Array.from({ length: 6 }, (_, index) =>
    yMin + (index / 5) * (yMax - yMin),
  );
  return (
    <NativeFigure
      name="dca"
      aria={t.dcaAria}
      legend={
        <Legend items={[
          { label: t.modelA, color: "var(--c-pred-a)" },
          { label: t.modelB, color: "var(--c-pred-b)" },
          { label: t.treatAll, color: "var(--c-gt)" },
          { label: t.treatNone, color: "var(--c-text-dim)", dashed: true },
        ]} />
      }
    >
      {yTicks.map((tick) => (
        <g key={tick}>
          <line x1={PLOT.left} x2={PLOT.right} y1={y(tick)} y2={y(tick)} stroke="var(--c-border)" />
          <text className="mono" x={PLOT.left - 10} y={y(tick) + 5} textAnchor="end" fill="var(--c-text-dim)">{tick.toFixed(1)}</text>
        </g>
      ))}
      {thresholds.map((threshold) => (
        <g key={threshold}>
          <line x1={x(threshold)} x2={x(threshold)} y1={PLOT.top} y2={PLOT.bottom} stroke="var(--c-border)" />
          <text className="mono" x={x(threshold)} y={PLOT.bottom + 18} textAnchor="middle" fill="var(--c-text-dim)">{threshold.toFixed(1)}</text>
        </g>
      ))}
      <Curve path={pointsPath(a, (point) => x(point.threshold), (point) => y(point.model))} color="var(--c-pred-a)" />
      <Curve path={pointsPath(b, (point) => x(point.threshold), (point) => y(point.model))} color="var(--c-pred-b)" />
      <Curve path={pointsPath(a, (point) => x(point.threshold), (point) => y(point.treatAll))} color="var(--c-gt)" />
      <Curve path={`M ${x(0.1)} ${y(0)} L ${x(0.6)} ${y(0)}`} color="var(--c-text-dim)" dashed />
      <text x={(PLOT.left + PLOT.right) / 2} y={HEIGHT - 4} textAnchor="middle" fill="var(--c-text-dim)">{t.threshold}</text>
      <text transform={`translate(15 ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`} textAnchor="middle" fill="var(--c-text-dim)">{t.netBenefit}</text>
    </NativeFigure>
  );
}

function subsetState(state: RiskPredictionState, subgroup?: string): RiskPredictionState {
  return {
    ...state,
    cases: subgroup
      ? state.cases.filter((case_) => case_.subgroup === subgroup)
      : state.cases,
  };
}

export function RiskGuardrailFigure() {
  const { lang } = useLang();
  const t = L[lang];
  const groups = [
    { label: t.pooled, state: subsetState(subgroupState) },
    { label: t.siteA, state: subsetState(subgroupState, "Site A") },
    { label: t.siteB, state: subsetState(subgroupState, "Site B") },
  ].map((group) => ({
    ...group,
    a: riskMetricValues(group.state, "A").calibrationGap,
    b: riskMetricValues(group.state, "B").calibrationGap,
  }));
  const chartX = 104;
  const chartWidth = 418;
  const valueX = (value: number) => chartX + value * chartWidth;
  return (
    <NativeFigure
      name="guardrail"
      aria={t.guardrailAria}
      legend={
        <Legend items={[
          { label: t.modelA, color: "var(--c-pred-a)" },
          { label: t.modelB, color: "var(--c-pred-b)" },
        ]} />
      }
    >
      {TICKS.map((tick) => (
        <g key={tick}>
          <line x1={valueX(tick)} x2={valueX(tick)} y1="18" y2="172" stroke="var(--c-border)" />
          <text className="mono" x={valueX(tick)} y="194" textAnchor="middle" fill="var(--c-text-dim)">{tick.toFixed(2)}</text>
        </g>
      ))}
      {groups.map((group, index) => {
        const y = 42 + index * 48;
        return (
          <g key={group.label}>
            <text x="16" y={y + 8} fill="var(--c-text)">{group.label}</text>
            <rect x={chartX} y={y - 8} width={(valueX(group.a) - chartX)} height="8" rx="4" fill="var(--c-pred-a)" />
            <rect x={chartX} y={y + 6} width={(valueX(group.b) - chartX)} height="8" rx="4" fill="var(--c-pred-b)" />
            <text className="mono" x={Math.min(valueX(group.a) + 7, 534)} y={y - 1} fill="var(--c-pred-a-text)">{format(group.a)}</text>
            <text className="mono" x={Math.min(valueX(group.b) + 7, 534)} y={y + 18} fill="var(--c-pred-b-text)">{format(group.b)}</text>
          </g>
        );
      })}
      <text x={(chartX + chartX + chartWidth) / 2} y="226" textAnchor="middle" fill="var(--c-text-dim)">{t.calibrationGap}</text>
    </NativeFigure>
  );
}
