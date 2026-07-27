import {
  readerConditionMetrics,
  readerTransitionMetrics,
} from "../../engine/metrics/readerStudy";
import { useLang } from "../../i18n/LanguageContext";
import type { ReaderStudyState } from "../../types/engine";
import { readerStudyPresetState } from "../../topics/reader-study/presets";

const FIGURE_CSS = `
.reader-metric-figure {
  display: block;
  width: 100%;
  height: auto;
  font-family: var(--font-mono);
}
.reader-metric-figure .title {
  fill: var(--c-text);
  font-size: var(--text-lg);
  font-weight: 700;
}
.reader-metric-figure .subtitle,
.reader-metric-figure .axis {
  fill: var(--c-text-dim);
  font-size: var(--text-xs);
}
.reader-metric-figure .label {
  fill: var(--c-text);
  font-size: var(--text-sm);
  font-weight: 600;
}
.reader-metric-figure .value {
  fill: var(--c-text);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
}
.reader-metric-figure .legend {
  font-size: var(--text-xs);
  font-weight: 600;
}

@media (max-width: 520px) {
  .reader-metric-figure {
    height: auto !important;
    max-height: 234px !important;
  }
  .reader-metric-figure .title {
    font-size: 20px;
  }
  .reader-metric-figure .subtitle {
    font-size: 14px;
  }
  .reader-metric-figure .axis {
    font-size: 16px;
  }
  .reader-metric-figure .label {
    font-size: 18px;
  }
  .reader-metric-figure .value {
    font-size: 18px;
  }
  .reader-metric-figure .legend {
    font-size: 14px;
  }
}
`;

function state(id: string): ReaderStudyState {
  return readerStudyPresetState(id).readerStudy!;
}

const xRatio = (value: number, start = 160, width = 420): number =>
  start + Math.max(0, Math.min(1, value)) * width;

function FigureShell({
  viewBox,
  label,
  children,
}: {
  viewBox: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{FIGURE_CSS}</style>
      <svg
        className="reader-metric-figure"
        viewBox={viewBox}
        role="img"
        aria-label={label}
      >
        {children}
      </svg>
    </>
  );
}

function RatioAxis({ y, start = 160, width = 420 }: { y: number; start?: number; width?: number }) {
  return (
    <g>
      <line x1={start} y1={y} x2={start + width} y2={y} stroke="var(--c-border)" />
      {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
        const x = start + tick * width;
        return (
          <g key={tick}>
            <line x1={x} y1={y - 4} x2={x} y2={y + 4} stroke="var(--c-border)" />
            <text className="axis" x={x} y={y + 18} textAnchor="middle">{tick.toFixed(2)}</text>
          </g>
        );
      })}
    </g>
  );
}

export function ReaderDiagnosticFigure() {
  const { lang } = useLang();
  const sample = state("sensitivity-specificity");
  const unaided = readerConditionMetrics(sample, "unaided");
  const assisted = readerConditionMetrics(sample, "assisted");
  const barStart = 220;
  const barWidth = 340;
  const rows = [
    { label: "Sensitivity", y: 126, a: unaided.sensitivity, b: assisted.sensitivity },
    { label: "Specificity", y: 206, a: unaided.specificity, b: assisted.specificity },
  ];
  const text = lang === "ko"
    ? {
        title: "같은 증례, 서로 다른 오류 방향",
        subtitle: "Sensitivity와 Specificity를 공통 0–1 scale에서 비교",
        a: "단독 판독",
        b: "AI 보조 판독",
        aria: "단독 판독과 AI 보조 판독의 sensitivity와 specificity 비교",
      }
    : {
        title: "Same cases, different error directions",
        subtitle: "Sensitivity and specificity on one shared 0–1 scale",
        a: "Unaided",
        b: "AI-assisted",
        aria: "Sensitivity and specificity for unaided and AI-assisted reading",
      };

  return (
    <FigureShell viewBox="0 0 640 285" label={text.aria}>
      <text className="title" x="20" y="27">{text.title}</text>
      <text className="subtitle" x="20" y="50">{text.subtitle}</text>
      <rect x="352" y="66" width="12" height="12" rx="2" fill="var(--c-pred-a)" />
      <text className="legend" x="371" y="77" fill="var(--c-pred-a-text)">{text.a}</text>
      <rect x="470" y="66" width="12" height="12" rx="2" fill="var(--c-pred-b)" />
      <text className="legend" x="489" y="77" fill="var(--c-pred-b-text)">{text.b}</text>
      {rows.map((row) => (
        <g key={row.label}>
          <text className="label" x="20" y={row.y + 22}>{row.label}</text>
          <rect x={barStart} y={row.y} width={xRatio(row.a, barStart, barWidth) - barStart} height="22" rx="4" fill="var(--c-pred-a)" fillOpacity=".72" />
          <rect x={barStart} y={row.y + 28} width={xRatio(row.b, barStart, barWidth) - barStart} height="22" rx="4" fill="var(--c-pred-b)" fillOpacity=".72" />
          <text className="value" x={xRatio(row.a, barStart, barWidth) + 7} y={row.y + 16}>{row.a.toFixed(2)}</text>
          <text className="value" x={xRatio(row.b, barStart, barWidth) + 7} y={row.y + 44}>{row.b.toFixed(2)}</text>
        </g>
      ))}
      <RatioAxis y={262} start={barStart} width={barWidth} />
    </FigureShell>
  );
}

function ReaderTransitionFigure({ kind }: { kind: "correction" | "automation-bias" }) {
  const { lang } = useLang();
  const sample = state("automation-bias");
  const metrics = readerTransitionMetrics(sample);
  const unaidedErrors = sample.readings.filter((reading) => reading.unaided !== reading.actual).length;
  const unaidedCorrect = sample.readings.length - unaidedErrors;
  const isCorrection = kind === "correction";
  const row = isCorrection
    ? {
        label: lang === "ko" ? "오류 교정률" : "Error-correction rate",
        detail: lang === "ko" ? "단독 오답 → AI 보조 정답" : "Unaided wrong → AI-assisted correct",
        value: metrics.correctionRate,
        count: `${metrics.corrected}/${unaidedErrors}`,
        color: "var(--c-gt)",
        text: "var(--c-gt-text)",
      }
    : {
        label: "Automation-bias rate",
        detail: lang === "ko" ? "단독 정답 → AI 보조 오답" : "Unaided correct → AI-assisted wrong",
        value: metrics.automationBiasRate,
        count: `${metrics.inducedErrors}/${unaidedCorrect}`,
        color: "var(--c-warn)",
        text: "var(--c-warn-text)",
      };
  const title = isCorrection
    ? (lang === "ko" ? "처음의 오류가 얼마나 교정됐는가" : "How often were initial errors corrected?")
    : (lang === "ko" ? "단독 정답에서 생긴 새 오류" : "New errors from correct unaided reads");
  const subtitle = isCorrection
    ? (lang === "ko" ? `분모: 단독 판독 오답 ${unaidedErrors}건` : `Denominator: ${unaidedErrors} unaided errors`)
    : (lang === "ko" ? `분모: 단독 판독 정답 ${unaidedCorrect}건` : `Denominator: ${unaidedCorrect} correct unaided reads`);

  return (
    <FigureShell viewBox="0 0 640 225" label={title}>
      <text className="title" x="20" y="27">{title}</text>
      <text className="subtitle" x="20" y="50">{subtitle}</text>
      <text className="label" x="20" y="104">{row.label}</text>
      <text className="subtitle transition-detail" x="20" y="135">{row.detail}</text>
      <rect
        className="transition-bar"
        x="250"
        y="91"
        width={xRatio(row.value, 250, 310) - 250}
        height="28"
        rx="4"
        fill={row.color}
        fillOpacity=".72"
      />
      <text className="value" x="560" y="82" fill={row.text} textAnchor="end">
        {row.count} · {(row.value * 100).toFixed(0)}%
      </text>
      <RatioAxis y={178} start={250} width={310} />
    </FigureShell>
  );
}

export function ReaderCorrectionFigure() {
  return <ReaderTransitionFigure kind="correction" />;
}

export function ReaderAutomationBiasFigure() {
  return <ReaderTransitionFigure kind="automation-bias" />;
}

function PairedReadingFigure({
  fieldA,
  fieldB,
  title,
  subtitle,
  aria,
  unit,
}: {
  fieldA: "unaidedTimeSec" | "unaidedWorkload";
  fieldB: "assistedTimeSec" | "assistedWorkload";
  title: string;
  subtitle: string;
  aria: string;
  unit: "s" | "/100";
}) {
  const { lang } = useLang();
  const sample = state(fieldA === "unaidedTimeSec" ? "balanced-assistance" : "reader-heterogeneity");
  const readings = sample.readings;
  const max = unit === "s" ? 80 : 100;
  const start = 132;
  const width = 438;
  const scale = (value: number) => start + value / max * width;
  const unaidedMean = readings.reduce((sum, reading) => sum + reading[fieldA], 0) / readings.length;
  const assistedMean = readings.reduce((sum, reading) => sum + reading[fieldB], 0) / readings.length;

  return (
    <FigureShell viewBox="0 0 640 355" label={aria}>
      <text className="title" x="20" y="27">{title}</text>
      <text className="subtitle" x="20" y="50">{subtitle}</text>
      <circle cx="362" cy="72" r="6" fill="var(--c-pred-a)" />
      <text className="legend" x="375" y="76" fill="var(--c-pred-a-text)">
        {lang === "ko" ? "단독" : "Unaided"}
      </text>
      <circle cx="466" cy="72" r="6" fill="var(--c-pred-b)" />
      <text className="legend" x="479" y="76" fill="var(--c-pred-b-text)">
        {lang === "ko" ? "AI 보조" : "AI-assisted"}
      </text>
      <text className="value" x="610" y="98" textAnchor="end">
        mean {unaidedMean.toFixed(1)} → {assistedMean.toFixed(1)} {unit}
      </text>
      {readings.map((reading, index) => {
        const y = 122 + index * 25;
        return (
          <g key={`${reading.readerId}-${reading.caseId}`}>
            <text className="axis" x="20" y={y + 4}>{reading.readerId}·{reading.caseId}</text>
            <line x1={scale(reading[fieldA])} y1={y} x2={scale(reading[fieldB])} y2={y} stroke="var(--c-border)" strokeWidth="2" />
            <circle cx={scale(reading[fieldA])} cy={y} r="5" fill="var(--c-pred-a)" />
            <circle cx={scale(reading[fieldB])} cy={y} r="5" fill="var(--c-pred-b)" />
          </g>
        );
      })}
      <line x1={start} y1="320" x2={start + width} y2="320" stroke="var(--c-border)" />
      {[0, max / 2, max].map((tick) => {
        const x = scale(tick);
        return (
          <g key={tick}>
            <line x1={x} y1="316" x2={x} y2="324" stroke="var(--c-border)" />
            <text className="axis" x={x} y="341" textAnchor="middle">{tick}{unit}</text>
          </g>
        );
      })}
    </FigureShell>
  );
}

export function ReaderTimeFigure() {
  const { lang } = useLang();
  return (
    <PairedReadingFigure
      fieldA="unaidedTimeSec"
      fieldB="assistedTimeSec"
      title={lang === "ko" ? "같은 reader·case의 시간을 짝지어 본다" : "Pair time within the same reader–case"}
      subtitle={lang === "ko" ? "모든 점은 엔진의 실제 관측값, 공통 0–80초 scale" : "Every point is an engine observation on one shared 0–80 s scale"}
      aria={lang === "ko" ? "단독 판독과 AI 보조 판독시간 paired plot" : "Paired unaided and AI-assisted reading times"}
      unit="s"
    />
  );
}

export function ReaderAgreementFigure() {
  const { lang } = useLang();
  const sample = state("balanced-assistance");
  const metrics = readerTransitionMetrics(sample);
  const cells = [
    { reader: "negative", ai: "negative", x: 240, y: 105 },
    { reader: "negative", ai: "positive", x: 395, y: 105 },
    { reader: "positive", ai: "negative", x: 240, y: 180 },
    { reader: "positive", ai: "positive", x: 395, y: 180 },
  ] as const;
  const count = (reader: "positive" | "negative", ai: "positive" | "negative") =>
    sample.readings.filter((reading) => reading.assisted === reader && reading.ai === ai).length;
  const title = lang === "ko" ? "일치와 정답은 같은 질문이 아니다" : "Agreement is not the same as correctness";
  return (
    <FigureShell viewBox="0 0 640 300" label={title}>
      <text className="title" x="20" y="27">{title}</text>
      <text className="subtitle" x="20" y="50">
        {lang === "ko" ? "Reader–AI 2×2 table에서 관측 일치율과 κ 계산" : "Observed agreement and κ from a Reader–AI 2×2 table"}
      </text>
      <text className="label" x="315" y="84" textAnchor="middle">AI −</text>
      <text className="label" x="470" y="84" textAnchor="middle">AI +</text>
      <text className="label" x="210" y="145" textAnchor="end">{lang === "ko" ? "판독 −" : "Reader −"}</text>
      <text className="label" x="210" y="220" textAnchor="end">{lang === "ko" ? "판독 +" : "Reader +"}</text>
      {cells.map((cell) => {
        const match = cell.reader === cell.ai;
        return (
          <g key={`${cell.reader}-${cell.ai}`}>
            <rect x={cell.x} y={cell.y} width="145" height="62" rx="6" fill={match ? "var(--c-gt)" : "var(--c-warn)"} fillOpacity=".28" />
            <text className="value" x={cell.x + 72.5} y={cell.y + 37} textAnchor="middle">
              n = {count(cell.reader, cell.ai)}
            </text>
          </g>
        );
      })}
      <rect x="238" y="260" width="12" height="12" rx="2" fill="var(--c-gt)" />
      <text className="legend" x="257" y="271" fill="var(--c-gt-text)">
        {lang === "ko" ? "일치" : "Agreement"}
      </text>
      <rect x="335" y="260" width="12" height="12" rx="2" fill="var(--c-warn)" />
      <text className="legend" x="354" y="271" fill="var(--c-warn-text)">
        {lang === "ko" ? "불일치" : "Disagreement"}
      </text>
      <text className="value" x="610" y="294" textAnchor="end">
        pₒ={metrics.observedAgreement.toFixed(2)} · κ={metrics.cohenKappa.toFixed(2)}
      </text>
    </FigureShell>
  );
}

export function ReaderMrmcFigure() {
  const { lang } = useLang();
  const sample = state("reader-heterogeneity");
  const readers = [...new Set(sample.readings.map((reading) => reading.readerId))];
  const cases = [...new Set(sample.readings.map((reading) => reading.caseId))];
  const title = lang === "ko" ? "Reader와 case를 모두 표본으로 남긴다" : "Keep both readers and cases as sampling units";
  return (
    <FigureShell viewBox="0 0 640 305" label={title}>
      <text className="title" x="20" y="27">{title}</text>
      <text className="subtitle" x="20" y="50">
        {lang === "ko" ? "8개 관측은 서로 독립인 8개 표본이 아님" : "Eight observations are not eight independent samples"}
      </text>
      {cases.map((caseId, index) => (
        <text key={caseId} className="label" x={220 + index * 82} y="92" textAnchor="middle">{caseId}</text>
      ))}
      {readers.map((readerId, readerIndex) => (
        <g key={readerId}>
          <text className="label" x="110" y={139 + readerIndex * 74} textAnchor="end">{readerId}</text>
          {cases.map((caseId, caseIndex) => {
            const reading = sample.readings.find((item) => item.readerId === readerId && item.caseId === caseId)!;
            const correct = reading.assisted === reading.actual;
            return (
              <g key={caseId}>
                <rect
                  x={180 + caseIndex * 82}
                  y={108 + readerIndex * 74}
                  width="78"
                  height="56"
                  rx="6"
                  fill={correct ? "var(--c-gt)" : "var(--c-warn)"}
                  fillOpacity=".3"
                />
                <text className="value" x={219 + caseIndex * 82} y={142 + readerIndex * 74} textAnchor="middle">
                  {correct ? "✓" : "×"}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <path d="M158 108 H172 V238 H158" fill="none" stroke="var(--c-pred-a)" strokeWidth="3" />
      <text className="legend" x="20" y="180" fill="var(--c-pred-a-text)">
        {lang === "ko" ? "Reader 분산" : "Reader variance"}
      </text>
      <path d="M180 258 V274 H504 V258" fill="none" stroke="var(--c-pred-b)" strokeWidth="3" />
      <text className="legend" x="342" y="294" fill="var(--c-pred-b-text)" textAnchor="middle">
        {lang === "ko" ? "Case 분산" : "Case variance"}
      </text>
      <rect x="514" y="114" width="12" height="12" rx="2" fill="var(--c-gt)" />
      <text className="legend" x="533" y="125" fill="var(--c-gt-text)">{lang === "ko" ? "정답" : "Correct"}</text>
      <rect x="514" y="145" width="12" height="12" rx="2" fill="var(--c-warn)" />
      <text className="legend" x="533" y="156" fill="var(--c-warn-text)">{lang === "ko" ? "오류" : "Error"}</text>
    </FigureShell>
  );
}

export function ReaderWorkloadFigure() {
  const { lang } = useLang();
  return (
    <PairedReadingFigure
      fieldA="unaidedWorkload"
      fieldB="assistedWorkload"
      title={lang === "ko" ? "Workload도 paired endpoint다" : "Workload is a paired endpoint too"}
      subtitle={lang === "ko" ? "Reader·case별 0–100 summary score를 공통 scale에서 비교" : "Reader–case summary scores on one shared 0–100 scale"}
      aria={lang === "ko" ? "단독 판독과 AI 보조 workload paired plot" : "Paired unaided and AI-assisted workload scores"}
      unit="/100"
    />
  );
}
