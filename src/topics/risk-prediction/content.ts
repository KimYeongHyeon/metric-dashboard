import type { LearnContent } from "../../types/topic";
import { RISK_PRESETS } from "./presets";
import { riskEngineState } from "./scenarioData";

function demo(presetId: string) {
  const preset = RISK_PRESETS.find((item) => item.id === presetId) ?? RISK_PRESETS[0]!;
  return riskEngineState(
    preset.state.cases,
    preset.state.horizon,
    preset.state.threshold,
  );
}

export const riskPredictionLearn: LearnContent = {
  intro:
    "Risk prediction estimates a future event probability or time-to-event risk, not only a present yes/no label. Evaluation therefore separates discrimination, calibration, prediction error, and clinical utility while making the time horizon and censoring rule explicit. Risk stratification, subgroup analysis, TRIPOD+AI, and PROBAST+AI add checks that a pooled scalar cannot provide.",
  sections: [
    {
      id: "auroc",
      title: "AUROC — fixed-horizon discrimination",
      formula:
        "\\mathrm{AUROC}=P(s_i>s_j\\mid Y_i=1,\\;Y_j=0)",
      figure: "risk-auroc",
      meaning:
        "AUROC asks whether a case with an event by a fixed horizon receives a higher score than a case without an event by that horizon.",
      features: [
        "Summarizes ranking separation across all score thresholds.",
        "At one fixed horizon, the task can be read as a binary event-by-time comparison.",
      ],
      caveats: [
        "A case censored before the horizon has an unknown label and needs an explicit censoring method.",
        "AUROC does not say whether a predicted probability such as 30% matches the observed frequency.",
        "A high ranking statistic does not determine the action threshold or net clinical benefit.",
      ],
      complements:
        "Pair with Calibration and Brier score at the same horizon, then examine DCA at the intended action thresholds.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("ranking-vs-calibration"),
        spotlightMetric: "risk-time-auc",
      },
    },
    {
      id: "c-index",
      title: "C-index — ordering event times",
      formula:
        "C=\\frac{N_{\\mathrm{concordant}}+0.5N_{\\mathrm{ties}}}{N_{\\mathrm{comparable}}}",
      figure: "risk-c-index",
      meaning:
        "C-index checks comparable patient pairs and asks whether the patient with the earlier observed event receives the higher risk score.",
      features: [
        "Extends rank comparison to time-to-event data.",
        "Uses event ordering and only pairs whose ordering can be determined under censoring.",
      ],
      caveats: [
        "One number averages across the follow-up period and can hide horizon-specific changes.",
        "Comparable-pair definitions and censoring assumptions must match across studies.",
        "C-index evaluates ordering, not probability alignment or clinical consequences.",
      ],
      complements:
        "Use time-dependent AUC for named horizons and Calibration or Integrated Brier score for probability accuracy.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("early-vs-late"),
        spotlightMetric: "risk-c-index",
      },
    },
    {
      id: "time-dependent-auc",
      title: "time-dependent AUC — discrimination at time t",
      formula:
        "\\mathrm{AUC}(t)=P(s_i>s_j\\mid T_i\\le t,\\;T_j>t)",
      figure: "risk-time-auc",
      meaning:
        "time-dependent AUC repeats the discrimination question at a named time t, so the set of cases and controls changes with the horizon.",
      features: [
        "Shows whether ranking separation changes between short and long follow-up.",
        "Connects a reported value to a clinically interpretable horizon such as 1, 3, or 5 years.",
      ],
      caveats: [
        "Case/control definitions and censoring weights vary by estimator.",
        "Selecting only one horizon can hide a different pattern elsewhere in follow-up.",
        "The metric still does not assess calibration or decision utility.",
      ],
      complements:
        "Plot several horizons and pair them with Integrated Brier score plus horizon-matched Calibration.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("early-vs-late"),
        spotlightMetric: "risk-time-auc",
      },
    },
    {
      id: "calibration",
      title: "Calibration — predicted probability vs observed frequency",
      formula:
        "P(Y(t)=1\\mid \\hat p(t)=p)\\approx p",
      figure: "risk-calibration",
      meaning:
        "Calibration compares predicted risk with observed event frequency. A reliability curve shows local departures; slope/intercept and the expected-to-observed ratio summarize different forms of mismatch.",
      features: [
        "Directly tests whether a statement such as 30% risk corresponds to about 30 events per 100 comparable patients.",
        "The curve reveals where probability alignment changes across the risk range.",
        "Slope, intercept, E/O ratio, and calibration gap describe different departures and should retain their definitions.",
      ],
      caveats: [
        "Bins, smoothing, sample size, horizon, and censoring correction change the estimate.",
        "Pooled calibration can hide site, scanner, demographic, or clinical subgroup shifts.",
        "A model can preserve ranking while systematically shifting probabilities.",
      ],
      complements:
        "Read with AUROC or C-index for ranking and Brier score for combined probability error.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("ranking-vs-calibration"),
        spotlightMetric: "risk-calibration",
      },
    },
    {
      id: "brier-score",
      title: "Brier score — probability error at one horizon",
      formula:
        "\\mathrm{BS}(t)=\\frac{1}{n}\\sum_{i=1}^{n}(\\hat p_i(t)-Y_i(t))^2",
      figure: "risk-brier",
      meaning:
        "Brier score averages squared differences between the predicted event probability and the observed event indicator at one horizon.",
      features: [
        "Responds to both ranking mistakes and probability misalignment.",
        "Keeps each case's probability error visible in a common squared-error scale.",
      ],
      caveats: [
        "Its reference scale depends on event prevalence and the evaluation horizon.",
        "Censoring before the horizon requires weighting or another explicit handling rule.",
        "The scalar does not show whether error comes from ranking, calibration, or one subgroup.",
      ],
      complements:
        "Pair with AUROC and Calibration to separate the sources of probability error.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("ranking-vs-calibration"),
        spotlightMetric: "risk-brier",
      },
    },
    {
      id: "integrated-brier-score",
      title: "Integrated Brier score — error across follow-up",
      formula:
        "\\mathrm{IBS}(\\tau)=\\frac{1}{\\tau}\\int_0^{\\tau}\\mathrm{BS}(t)\\,dt",
      figure: "risk-ibs",
      meaning:
        "Integrated Brier score aggregates time-specific Brier scores across a follow-up interval rather than reporting one horizon alone.",
      features: [
        "Summarizes probability error across multiple time points.",
        "Makes the integration interval part of the metric definition.",
      ],
      caveats: [
        "Production estimates usually use time-specific survival predictions and inverse-probability-of-censoring weights.",
        "The interactive demo uses a constant-hazard teaching curve and excludes labels unknown before each time point.",
        "Different integration windows or censoring estimators are not directly interchangeable.",
      ],
      complements:
        "Report time-dependent AUC and Calibration at clinically relevant horizons beside the integrated summary.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("early-vs-late"),
        spotlightMetric: "risk-ibs",
      },
    },
    {
      id: "net-benefit",
      title: "DCA and Net Benefit — utility at an action threshold",
      formula:
        "\\mathrm{NB}(p_t)=\\frac{TP}{n}-\\frac{FP}{n}\\frac{p_t}{1-p_t}",
      figure: "risk-dca",
      meaning:
        "Decision curve analysis compares model-guided action with treat-all and treat-none strategies across thresholds by weighting false positives according to the threshold odds.",
      features: [
        "Links predicted risk to a concrete action rule.",
        "Shows the threshold ranges where one strategy leads another in net benefit.",
        "Makes the relative consequence of FP and FN explicit through the chosen threshold.",
      ],
      caveats: [
        "Net benefit depends on the clinical action, eligible population, horizon, and threshold range.",
        "A discrimination lead does not guarantee a net-benefit lead at the operating threshold.",
        "Unrealistic thresholds can make a curve clinically irrelevant even when it is mathematically valid.",
      ],
      complements:
        "Use Calibration to verify the probability scale and report the actual threshold policy beside DCA.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("threshold-utility"),
        spotlightMetric: "risk-net-benefit",
      },
    },
    {
      id: "risk-governance",
      title: "Risk stratification, subgroups, TRIPOD+AI, and PROBAST+AI",
      figure: "risk-guardrail",
      meaning:
        "Risk groups, Kaplan–Meier or cumulative-incidence curves, subgroup breakdowns, transparent reporting, and risk-of-bias assessment are supporting checks rather than replacements for patient-level metrics.",
      features: [
        "Risk-group curves show whether outcomes separate over time at the group level.",
        "Demographic and clinical subgroup analysis tests whether pooled performance persists across deployment contexts.",
        "TRIPOD+AI structures transparent reporting; PROBAST+AI examines risk of bias and applicability.",
      ],
      caveats: [
        "Risk-group separation does not prove that individual predicted probabilities are calibrated.",
        "Subgroup sample sizes and multiplicity can make apparent differences unstable.",
        "Reporting and bias tools are not performance metrics and should not be collapsed into the metric table.",
      ],
      complements:
        "Keep the primary metric set, subgroup breakdown, reporting checklist, and bias/applicability assessment as separate evidence layers.",
      miniSim: {
        kind: "risk-time-tradeoff",
        initialState: demo("subgroup-shift"),
        spotlightMetric: "risk-calibration",
      },
    },
  ],
  complementarity: {
    intro:
      "Risk-prediction metrics answer different questions, so prediction A can lead on ordering while prediction B leads on probability error or threshold-specific utility.",
    pairs: [
      { blindSpot: "Ranking without probability alignment", blindMetric: "AUROC / C-index", caughtBy: "Calibration" },
      { blindSpot: "One horizon hides time variation", blindMetric: "AUROC / Brier score", caughtBy: "time-dependent AUC / Integrated Brier score" },
      { blindSpot: "Statistical performance without action consequences", blindMetric: "C-index", caughtBy: "DCA / Net Benefit" },
      { blindSpot: "Pooled result hides deployment shift", blindMetric: "Overall cohort metrics", caughtBy: "Subgroup analysis" },
    ],
    benchmarks: [
      {
        name: "Risk prediction evaluation report",
        task: "Evaluate a censored clinical event prediction model",
        combination:
          "C-index + time-dependent AUC + Calibration + Brier score / Integrated Brier score + DCA + subgroup analysis",
        perspective:
          "Ordering, probability alignment, time-varying error, action utility, and transportability remain separate.",
      },
    ],
  },
};
