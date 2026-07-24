/**
 * MetricFigure — dispatches a figure key to its static example component.
 *
 * Every figure key declared in the figure contract maps to a
 * default-exported component under this directory. A known key renders that
 * component inside the IoU-derived canonical figure frame. An unknown or
 * undefined key renders nothing, so callers can pass an optional section.figure
 * straight through.
 */

import type { ComponentType } from "react";
import { useLang } from "../../i18n/LanguageContext";
import DiceFigure from "./DiceFigure";
import IouFigure from "./IouFigure";
import SensitivityFigure from "./SensitivityFigure";
import PrecisionFigure from "./PrecisionFigure";
import HausdorffFigure from "./HausdorffFigure";
import Hd95Figure from "./Hd95Figure";
import SurfaceDistanceFigure from "./SurfaceDistanceFigure";
import NsdFigure from "./NsdFigure";
import VolumeFigure from "./VolumeFigure";
import LesionWiseFigure from "./LesionWiseFigure";
import ClDiceFigure from "./ClDiceFigure";
import MatchingFigure from "./MatchingFigure";
import DetConfusionFigure from "./DetConfusionFigure";
import PrCurveFigure from "./PrCurveFigure";
import ApThresholdFigure from "./ApThresholdFigure";
import FrocFigure from "./FrocFigure";
import SensAtFpFigure from "./SensAtFpFigure";
import ClassificationConfusionMatrixFigure from "./ClassificationConfusionMatrixFigure";
import {
  ClassificationAccuracyFigure,
  ClassificationColumnsFigure,
  ClassificationConfusionFigure,
  ClassificationCurveFigure,
  ClassificationF1Figure,
  ClassificationRowsFigure,
  ClassificationThresholdFigure,
} from "./ClassificationFigures";
import {
  RegressionMaeFigure,
  RegressionMseFigure,
  RegressionRmseFigure,
} from "./RegressionErrorFigure";
import {
  RegressionBiasFigure,
  RegressionPearsonFigure,
  RegressionR2Figure,
  RegressionSpearmanFigure,
} from "./RegressionFitFigure";
import {
  ReportClinicalAcceptanceFigure,
  ReportBertScoreFigure,
  ReportBleuFigure,
  ReportCheXbertF1Figure,
  ReportCrimsonFigure,
  ReportGreenFigure,
  ReportGraphF1Figure,
  ReportLlmEvaluatorFigure,
  ReportMeteorFigure,
  ReportRateScoreFigure,
  ReportRougeFigure,
  ReportSrrBertF1Figure,
  ReportTemporalF1Figure,
} from "./ReportGenerationFigures";
import {
  VlmClipScoreFigure,
  VlmMapFigure,
  VlmMrrFigure,
  VlmNdcgFigure,
  VlmRecallFigure,
} from "./VlmFigures";
import {
  SynthesisFidFigure,
  SynthesisKidFigure,
  SynthesisPrecisionFigure,
  SynthesisRecallFigure,
} from "./SynthesisFigures";
import {
  RiskAurocFigure,
  RiskBrierFigure,
  RiskCalibrationFigure,
  RiskCIndexFigure,
  RiskDcaFigure,
  RiskGuardrailFigure,
  RiskIbsFigure,
  RiskTimeAucFigure,
} from "./RiskPredictionFigures";
import {
  ReaderAgreementFigure,
  ReaderAutomationBiasFigure,
  ReaderCorrectionFigure,
  ReaderDiagnosticFigure,
  ReaderMrmcFigure,
  ReaderTimeFigure,
  ReaderWorkloadFigure,
} from "./ReaderStudyFigures";

interface MetricFigureProps {
  /** Figure key from the contract; unknown/undefined renders nothing. */
  figure?: string;
}

/** Figure key -> static example component, per the figure contract. */
const FIGURES: Record<string, ComponentType> = {
  // Segmentation
  dice: DiceFigure,
  iou: IouFigure,
  sensitivity: SensitivityFigure,
  precision: PrecisionFigure,
  hd: HausdorffFigure,
  hd95: Hd95Figure,
  assd: SurfaceDistanceFigure,
  nsd: NsdFigure,
  volume: VolumeFigure,
  lesionwise: LesionWiseFigure,
  cldice: ClDiceFigure,
  // Detection
  "det-matching": MatchingFigure,
  "det-confusion": DetConfusionFigure,
  "pr-curve": PrCurveFigure,
  "ap-threshold": ApThresholdFigure,
  "froc-fig": FrocFigure,
  sensatfp: SensAtFpFigure,
  "classification-confusion-matrix": ClassificationConfusionMatrixFigure,
  "cls-confusion": ClassificationConfusionFigure,
  "cls-rows": ClassificationRowsFigure,
  "cls-columns": ClassificationColumnsFigure,
  "cls-accuracy": ClassificationAccuracyFigure,
  "cls-f1": ClassificationF1Figure,
  "cls-threshold": ClassificationThresholdFigure,
  "cls-curves": ClassificationCurveFigure,
  "reg-mae": RegressionMaeFigure,
  "reg-mse": RegressionMseFigure,
  "reg-rmse": RegressionRmseFigure,
  "reg-r2": RegressionR2Figure,
  "reg-bias": RegressionBiasFigure,
  "reg-pearson": RegressionPearsonFigure,
  "reg-spearman": RegressionSpearmanFigure,
  "report-bleu": ReportBleuFigure,
  "report-rouge": ReportRougeFigure,
  "report-meteor": ReportMeteorFigure,
  "report-bertscore": ReportBertScoreFigure,
  "report-ratescore": ReportRateScoreFigure,
  "report-temporal-f1": ReportTemporalF1Figure,
  "report-chexbert-f1": ReportCheXbertF1Figure,
  "report-srr-bert-f1": ReportSrrBertF1Figure,
  "report-graph-f1": ReportGraphF1Figure,
  "report-green": ReportGreenFigure,
  "report-crimson": ReportCrimsonFigure,
  "report-llm-evaluator": ReportLlmEvaluatorFigure,
  "report-clinical-acceptance": ReportClinicalAcceptanceFigure,
  "vlm-recall-at-k": VlmRecallFigure,
  "vlm-mrr": VlmMrrFigure,
  "vlm-map": VlmMapFigure,
  "vlm-ndcg": VlmNdcgFigure,
  "vlm-clipscore": VlmClipScoreFigure,
  "synth-fid": SynthesisFidFigure,
  "synth-kid": SynthesisKidFigure,
  "synth-precision": SynthesisPrecisionFigure,
  "synth-recall": SynthesisRecallFigure,
  "risk-auroc": RiskAurocFigure,
  "risk-c-index": RiskCIndexFigure,
  "risk-time-auc": RiskTimeAucFigure,
  "risk-calibration": RiskCalibrationFigure,
  "risk-brier": RiskBrierFigure,
  "risk-ibs": RiskIbsFigure,
  "risk-dca": RiskDcaFigure,
  "risk-guardrail": RiskGuardrailFigure,
  "reader-diagnostic": ReaderDiagnosticFigure,
  "reader-correction": ReaderCorrectionFigure,
  "reader-automation-bias": ReaderAutomationBiasFigure,
  "reader-time": ReaderTimeFigure,
  "reader-agreement": ReaderAgreementFigure,
  "reader-mrmc": ReaderMrmcFigure,
  "reader-workload": ReaderWorkloadFigure,
};

const L = {
  ko: { caption: "예시" },
  en: { caption: "example" },
} as const;

const frameStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-2)",
  padding: "var(--space-4)",
  background: "var(--c-surface-2)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-xl)",
  overflow: "hidden",
};

const FIGURE_CSS = `
.metric-figure-visual {
  display:grid;
  place-items:stretch center;
  width:100%;
  min-width:0;
  color:var(--c-text-dim);
  font-family:var(--font-mono);
  font-size:var(--text-xs);
  line-height:1.35;
}

/* IoUFigure is the canonical visual reference: a compact 234px stage, mono
   labels, flat token-only marks, and no slide-like overflow. Domain-specific
   geometry stays inside each figure; the shared stage keeps their tone equal. */
.metric-figure-visual > svg,
.metric-figure-visual > .risk-native-figure > svg,
.metric-figure-visual .synth-plot-compact > svg {
  display:block;
  width:100% !important;
  min-width:0 !important;
  max-width:none !important;
  height:234px !important;
  min-height:0 !important;
  max-height:234px !important;
  font-family:var(--font-mono) !important;
}

.metric-figure-visual svg text {
  font-family:var(--font-mono) !important;
}

.metric-figure-visual .risk-native-svg {
  aspect-ratio:auto !important;
}

.metric-figure-visual .risk-native-legend,
.metric-figure-visual .synth-legend,
.metric-figure-visual .synth-keyboard-help,
.metric-figure-visual > div > p {
  font-family:var(--font-mono) !important;
  font-size:var(--text-xs) !important;
}

.metric-figure-visual .vlm-metric-figure {
  min-width:0 !important;
}

@media (max-width: 520px) {
  .metric-figure-visual > .reader-metric-figure {
    height:auto !important;
    max-height:234px !important;
  }
}
`;

const captionStyle: React.CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: 0,
  color: "var(--text-quaternary)",
};

export function MetricFigure({ figure }: MetricFigureProps) {
  const { lang } = useLang();
  const Figure = figure ? FIGURES[figure] : undefined;
  if (!Figure) {
    return null;
  }
  return (
    <figure style={frameStyle} data-figure-style="iou">
      <style>{FIGURE_CSS}</style>
      <figcaption style={captionStyle}>{L[lang].caption}</figcaption>
      <div className="metric-figure-visual" data-figure={figure}>
        <Figure />
      </div>
    </figure>
  );
}

export default MetricFigure;
