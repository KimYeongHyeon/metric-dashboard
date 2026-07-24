import { useLang } from "../../i18n/LanguageContext";
import type {
  RiskPredictionCase,
  RiskPredictionState,
} from "../../types/engine";

interface RiskPredictionPlotProps {
  readonly state: RiskPredictionState;
  readonly compact?: boolean;
  readonly ariaLabel?: string;
}

const L = {
  ko: {
    label: "환자별 event 또는 censoring 시점과 예측 A, B의 위험 확률",
    event: "event",
    censored: "censored",
    a: "예측 A",
    b: "예측 B",
    time: "추적 시간",
    risk: "예측 risk",
    horizon: "평가 horizon",
  },
  en: {
    label: "Event or censoring time and predicted risk from A and B by patient",
    event: "event",
    censored: "censored",
    a: "Prediction A",
    b: "Prediction B",
    time: "follow-up time",
    risk: "predicted risk",
    horizon: "evaluation horizon",
  },
} as const;

const WIDTH = 560;
const LEFT = 44;
const TIME_END = 310;
const RISK_START = 360;
const RISK_END = 532;
const TOP = 34;
const ROW = 27;

function maxTime(cases: readonly RiskPredictionCase[], horizon: number): number {
  return Math.max(horizon, ...cases.map((case_) => case_.eventTime), 1);
}

export function RiskPredictionLegend() {
  const { lang } = useLang();
  const t = L[lang];
  return (
    <div className="risk-legend">
      <span><i className="risk-event" aria-hidden="true" />{t.event}</span>
      <span><i className="risk-censor" aria-hidden="true">×</i>{t.censored}</span>
      <span><i className="risk-a" aria-hidden="true" />{t.a}</span>
      <span><i className="risk-b" aria-hidden="true" />{t.b}</span>
      <style>{`
        .risk-legend { display:flex; flex-wrap:wrap; gap:var(--space-3); color:var(--c-text-dim); font:var(--text-xs) var(--font-ui); }
        .risk-legend span { display:inline-flex; align-items:center; gap:var(--space-1); }
        .risk-legend i { display:inline-block; width:10px; height:10px; flex:0 0 auto; }
        .risk-event { border-radius:var(--radius-full); background:var(--c-gt); }
        .risk-censor { color:var(--c-warn-text); font-style:normal; font-weight:700; line-height:9px; }
        .risk-a { height:3px !important; background:var(--c-pred-a); }
        .risk-b { height:3px !important; background:var(--c-pred-b); }
      `}</style>
    </div>
  );
}

export function RiskPredictionPlot({
  state,
  compact = false,
  ariaLabel,
}: RiskPredictionPlotProps) {
  const { lang } = useLang();
  const t = L[lang];
  const shown = compact ? state.cases.slice(0, 8) : state.cases;
  const height = Math.max(150, TOP + shown.length * ROW + 34);
  const timeMax = maxTime(state.cases, state.horizon);
  const timeX = (value: number) =>
    LEFT + (Math.min(timeMax, Math.max(0, value)) / timeMax) * (TIME_END - LEFT);
  const riskX = (value: number) =>
    RISK_START + Math.min(1, Math.max(0, value)) * (RISK_END - RISK_START);

  return (
    <svg
      className="risk-prediction-plot"
      width="100%"
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={ariaLabel ?? t.label}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width={WIDTH} height={height} rx="8" fill="var(--c-surface-2)" />
      <text x={(LEFT + TIME_END) / 2} y="18" textAnchor="middle" fill="var(--c-text-dim)">
        {t.time}
      </text>
      <text x={(RISK_START + RISK_END) / 2} y="18" textAnchor="middle" fill="var(--c-text-dim)">
        {t.risk}
      </text>
      <line x1={LEFT} y1="27" x2={TIME_END} y2="27" stroke="var(--c-border)" />
      <line x1={RISK_START} y1="27" x2={RISK_END} y2="27" stroke="var(--c-border)" />
      <line
        x1={timeX(state.horizon)}
        y1="25"
        x2={timeX(state.horizon)}
        y2={height - 24}
        stroke="var(--c-warn)"
        strokeDasharray="4 3"
      />
      {shown.map((case_, index) => {
        const y = TOP + index * ROW + 10;
        const eventX = timeX(case_.eventTime);
        return (
          <g key={case_.id}>
            <text x="8" y={y + 4} fill="var(--c-text-dim)">
              {case_.id}
            </text>
            <line x1={LEFT} y1={y} x2={eventX} y2={y} stroke="var(--c-border)" />
            {case_.eventObserved ? (
              <circle cx={eventX} cy={y} r="4" fill="var(--c-gt)" />
            ) : (
              <g stroke="var(--c-warn)" strokeWidth="2">
                <line x1={eventX - 4} y1={y - 4} x2={eventX + 4} y2={y + 4} />
                <line x1={eventX + 4} y1={y - 4} x2={eventX - 4} y2={y + 4} />
              </g>
            )}
            <line
              x1={RISK_START}
              y1={y - 3}
              x2={riskX(case_.riskA)}
              y2={y - 3}
              stroke="var(--c-pred-a)"
              strokeWidth="4"
            />
            {case_.riskB === undefined ? null : (
              <line
                x1={RISK_START}
                y1={y + 4}
                x2={riskX(case_.riskB)}
                y2={y + 4}
                stroke="var(--c-pred-b)"
                strokeWidth="4"
              />
            )}
          </g>
        );
      })}
      <text x={LEFT} y={height - 8} fill="var(--c-text-dim)" textAnchor="middle">0</text>
      <text x={TIME_END} y={height - 8} fill="var(--c-text-dim)" textAnchor="middle">
        {timeMax}
      </text>
      <text x={RISK_START} y={height - 8} fill="var(--c-text-dim)" textAnchor="middle">0</text>
      <text x={RISK_END} y={height - 8} fill="var(--c-text-dim)" textAnchor="middle">1</text>
      <text
        x={timeX(state.horizon)}
        y={height - 8}
        fill="var(--c-warn-text)"
        textAnchor="middle"
      >
        {t.horizon}
      </text>
      <style>{`
        .risk-prediction-plot { min-width:0; font:var(--text-xs) var(--font-mono); }
      `}</style>
    </svg>
  );
}

export default RiskPredictionPlot;
