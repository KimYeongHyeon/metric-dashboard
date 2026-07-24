import type { Scenario } from "../../types/topic";
import { RISK_PRESETS } from "./presets";
import { riskEngineState } from "./scenarioData";

function state(id: string) {
  const preset = RISK_PRESETS.find((item) => item.id === id) ?? RISK_PRESETS[0]!;
  return riskEngineState(
    preset.state.cases,
    preset.state.horizon,
    preset.state.threshold,
  );
}

export const riskPredictionScenarios: Scenario[] = [
  {
    id: "recurrence-ranking-calibration",
    title: "Recurrence risk: rank separation vs probability alignment",
    clinical: {
      situation:
        "Two models estimate five-year recurrence risk after curative treatment.",
      modality: "Imaging plus clinical variables",
      atStake:
        "Model A separates earlier events, while model B keeps probabilities closer to the observed event rate.",
      consequence:
        "Patient ordering and the probability attached to that ordering can lead the comparison in different directions.",
    },
    state: state("ranking-vs-calibration"),
    teachingPoint:
      "C-index and horizon-specific AUC emphasize ordering; Calibration gap and Brier score emphasize the probability scale.",
    reference:
      "Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.",
  },
  {
    id: "horizon-censoring",
    title: "Progression risk: the horizon changes the comparison set",
    clinical: {
      situation:
        "Progression risk is reviewed at four years in a cohort with early events, late events, and incomplete follow-up.",
      modality: "Longitudinal oncology imaging",
      atStake:
        "A patient censored before the horizon cannot be assigned a known event-by-horizon label without a censoring estimator.",
      consequence:
        "Changing the horizon changes which pairs inform C-index and which cases enter time-dependent AUC or Brier score.",
    },
    state: state("early-vs-late"),
    teachingPoint:
      "Time-aware metrics are inseparable from the horizon and censoring rule used to define comparable cases.",
    reference:
      "Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.",
  },
  {
    id: "intervention-threshold",
    title: "Follow-up intervention: ranking vs net benefit",
    clinical: {
      situation:
        "A service uses predicted five-year risk to decide who receives intensified imaging follow-up.",
      modality: "Risk-guided surveillance",
      atStake:
        "The action threshold encodes how a missed event is weighed against an unnecessary follow-up.",
      consequence:
        "A model can lead on ranking while another strategy leads in net benefit at the selected threshold.",
    },
    state: state("threshold-utility"),
    teachingPoint:
      "DCA evaluates a decision rule at explicit thresholds; it does not inherit the ordering of AUROC or C-index.",
    reference:
      "Vickers AJ, Elkin EB. Decision curve analysis. Med Decis Making. 2006.",
  },
  {
    id: "site-subgroup-shift",
    title: "External site: pooled metrics hide subgroup shift",
    clinical: {
      situation:
        "A risk model is evaluated across two hospitals with different event rates and acquisition pathways.",
      modality: "Multi-site clinical deployment",
      atStake:
        "Pooled ranking and error can obscure site-specific probability alignment.",
      consequence:
        "The deployment report needs site and clinical subgroup breakdowns beside the pooled metric set.",
    },
    state: state("subgroup-shift"),
    teachingPoint:
      "Risk stratification and subgroup analysis support transportability review, while TRIPOD+AI and PROBAST+AI keep reporting and bias assessment separate from performance metrics.",
    reference:
      "Evaluation Metric: Risk Prediction slides 13–14 (source deck, 2026-07-24).",
  },
];
