import type { LearnContent } from "../../types/topic";
import { readerStudyPresetState } from "./presets";

export const readerStudyLearn: LearnContent = {
  intro:
    "A Reader Test asks how the same readers handle the same cases without and with an AI intervention. The clinical scenario and workflow—concurrent, sequential, triage, second reader, or prescreening—determine what should be measured. Diagnostic performance, efficiency, reliance, agreement, reader/case heterogeneity, and subjective workload are paired but non-interchangeable outcomes; inference must retain both reader and case as sampling units.",
  sections: [
    {
      id: "assisted-sensitivity-specificity",
      title: "Assisted Sensitivity / Specificity",
      formula:
        "\\begin{aligned}\\mathrm{Sensitivity}&=\\frac{TP}{TP+FN}\\\\[4pt]\\mathrm{Specificity}&=\\frac{TN}{TN+FP}\\end{aligned}",
      figure: "reader-diagnostic",
      meaning:
        "Sensitivity and Specificity compare positive-case detection and negative-case rejection under unaided and AI-assisted reading at a prespecified decision threshold.",
      features: [
        "Keeps missed positive cases separate from new false-positive decisions.",
        "A paired change can be computed on the same reader–case observations.",
        "The operating threshold can be aligned with the intended clinical workflow.",
      ],
      caveats: [
        "A sensitivity gain can coincide with a specificity loss; neither direction summarizes the whole workflow.",
        "Multiple thresholds and endpoints need prespecified multiplicity control.",
        "Reader Test inference must account for repeated readers and repeated cases rather than applying an ordinary independent-sample test.",
      ],
      complements:
        "Read with Reading Time, Error-correction rate, Automation-bias rate, and the MRMC paired effect.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("sensitivity-specificity"),
        spotlightMetric: "sensitivity",
      },
    },
    {
      id: "error-correction-rate",
      title: "Error-correction rate",
      formula:
        "\\mathrm{Correction\\ Rate}=\\frac{N(U\\neq Y,\\ A=Y)}{N(U\\neq Y)}",
      figure: "reader-correction",
      meaning:
        "Error-correction rate is the fraction of unaided errors that become correct after the AI-assisted decision.",
      features: [
        "Directly follows initial-to-final change in a sequential workflow.",
        "Separates recoverable human errors from cases that remain incorrect.",
        "Can be stratified by case difficulty, reader group, or AI correctness.",
      ],
      caveats: [
        "A high value can coexist with newly induced errors on cases the reader initially answered correctly.",
        "The denominator changes with reader skill and case spectrum.",
        "The metric does not by itself establish whether the AI or the reader caused the final correction.",
      ],
      complements:
        "Pair with Automation-bias rate and AI acceptance rate so beneficial and harmful changes are counted together.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("automation-bias"),
        spotlightMetric: "correctionRate",
      },
    },
    {
      id: "automation-bias-rate",
      title: "Automation-bias rate / AI acceptance",
      formula:
        "\\begin{aligned}\\mathrm{Bias\\ Rate}&=\\frac{N(U=Y,\\ A\\neq Y)}{N(U=Y)}\\\\\\mathrm{Acceptance}&=\\frac{N(U\\neq AI,\\ A=AI)}{N(U\\neq AI)}\\end{aligned}",
      figure: "reader-automation-bias",
      meaning:
        "Automation-bias rate counts initially correct decisions that become wrong after assistance, while AI acceptance asks how often readers follow the AI when they initially disagree.",
      features: [
        "Makes harmful reliance visible instead of treating every decision change as one category.",
        "Links reader behavior to whether the AI suggestion was correct or incorrect.",
        "Supports case-level review of overruled correct AI and accepted wrong AI.",
      ],
      caveats: [
        "Acceptance is not a quality grade: accepting a correct suggestion and accepting an incorrect suggestion have different consequences.",
        "Concurrent workflows may not expose a clean unaided decision unless the protocol records one.",
        "Binary counts can hide confidence, localization, and the reason for a change.",
      ],
      complements:
        "Read with Error-correction rate, Reader–AI agreement, and qualitative review of disagreement cases.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("automation-bias"),
        spotlightMetric: "automationBiasRate",
      },
    },
    {
      id: "reading-time",
      title: "Reading Time",
      formula:
        "\\Delta T=\\frac{1}{N}\\sum_{r,c}\\left(T^{\\mathrm{AI}}_{rc}-T^{\\mathrm{unaided}}_{rc}\\right)",
      figure: "reader-time",
      meaning:
        "Reading Time measures efficiency by pairing each reader–case duration before and after the AI intervention.",
      features: [
        "Captures workflow burden that diagnostic accuracy alone cannot show.",
        "Paired trajectories reveal whether speed changes are shared or reader-specific.",
        "The unit remains clinically interpretable in seconds per case.",
      ],
      caveats: [
        "Reading times are commonly right-skewed; a log transform and a reader random effect may be needed.",
        "Faster reading can coincide with more induced errors or lower sensitivity.",
        "Interface latency, training, and case order can confound the observed difference.",
      ],
      complements:
        "Pair with assisted Sensitivity / Specificity and NASA-TLX rather than treating speed as a standalone endpoint.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("balanced-assistance"),
        spotlightMetric: "readingTime",
      },
    },
    {
      id: "reader-ai-agreement",
      title: "Reader–AI agreement — observed agreement and Cohen’s κ",
      formula:
        "\\kappa=\\frac{p_o-p_e}{1-p_e}",
      figure: "reader-agreement",
      meaning:
        "Observed agreement is the fraction of matching reader and AI decisions; Cohen’s κ subtracts the agreement expected from their marginal positive rates.",
      features: [
        "Distinguishes raw matching from agreement expected by chance under the observed marginals.",
        "Reader–AI disagreement identifies cases for complementary-error review.",
        "Inter-reader and intra-reader variants can track reproducibility across sessions.",
      ],
      caveats: [
        "κ is sensitive to prevalence and marginal imbalance, so observed agreement should be displayed beside it.",
        "Agreement does not determine correctness; two agents can agree on the same wrong answer.",
        "Fleiss κ or ICC may be more appropriate for more than two raters or continuous ratings.",
      ],
      complements:
        "Read with reference-based accuracy and the Error-correction / Automation-bias transition counts.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("balanced-assistance"),
        spotlightMetric: "kappa",
      },
    },
    {
      id: "mrmc-paired-effect",
      title: "Paired effect and MRMC inference",
      formula:
        "Y_{rc}=\\mu+\\tau_{\\mathrm{AI}}+R_r+C_c+(RC)_{rc}+\\varepsilon_{rc}",
      figure: "reader-mrmc",
      meaning:
        "An MRMC or mixed-effects analysis estimates the AI-condition effect while retaining reader variance, case variance, and their correlation structure.",
      features: [
        "Uses both readers and cases as sampling units rather than pretending all observations are independent.",
        "Supports reader-level and case-level heterogeneity analyses.",
        "Matches paired, crossover, and washout designs used in controlled Reader Tests.",
      ],
      caveats: [
        "The dashboard reports descriptive paired effects only; a valid confidence interval requires the prespecified MRMC or mixed model.",
        "A small reader sample limits generalization to the reader population even when many cases are included.",
        "Reader count, case count, effect size, correlation, and multiplicity must be considered during power planning.",
      ],
      complements:
        "Use endpoint-specific methods: MRMC for reader-level AUROC, clustered bootstrap for PPV/NPV, LMM for Reading Time, and mixed logistic regression for AI acceptance.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("reader-heterogeneity"),
        spotlightMetric: "pairedAccuracy",
      },
    },
    {
      id: "subjective-workload",
      title: "Subjective workload — NASA-TLX and ordinal ratings",
      formula:
        "\\mathrm{Raw\\ TLX}=\\frac{1}{6}\\sum_{d=1}^{6}x_d",
      figure: "reader-workload",
      meaning:
        "NASA-TLX summarizes mental, physical, temporal, performance, effort, and frustration ratings; Likert items capture usability, trust, realism, or perceived utility when no objective reference exists.",
      features: [
        "Surfaces burden and acceptance that performance endpoints do not measure.",
        "Can explain why a faster or more accurate workflow is not adopted.",
        "Is applicable to image synthesis, denoising, and other tasks where the reference criterion is incomplete.",
      ],
      caveats: [
        "Likert items are ordinal; report distributions or medians and use ordinal or nonparametric analyses when appropriate.",
        "Question wording, scale anchors, and administration timing are part of the measurement.",
        "Self-report does not replace diagnostic performance or direct workflow observations.",
      ],
      complements:
        "Pair NASA-TLX or Likert ratings with Reading Time, diagnostic endpoints, and acceptance behavior.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("reader-heterogeneity"),
        spotlightMetric: "workload",
      },
    },
  ],
  complementarity: {
    intro:
      "Reader Tests combine outcomes because the clinical effect can move in different directions across diagnostic performance, efficiency, reliance, agreement, and burden.",
    pairs: [
      {
        blindSpot: "Corrections can hide newly induced errors",
        blindMetric: "Error-correction rate",
        caughtBy: "Automation-bias rate",
      },
      {
        blindSpot: "Accuracy can hide workflow burden",
        blindMetric: "Assisted Sensitivity / Specificity",
        caughtBy: "Reading Time + NASA-TLX",
      },
      {
        blindSpot: "Agreement can be shared error",
        blindMetric: "Cohen’s κ",
        caughtBy: "Reference-based accuracy + disagreement review",
      },
      {
        blindSpot: "A mean change can hide reader/case heterogeneity",
        blindMetric: "Pooled paired effect",
        caughtBy: "MRMC + reader-level and case-level analysis",
      },
    ],
    benchmarks: [
      {
        name: "Controlled Reader Test report",
        task: "Compare unaided and AI-assisted reading on shared cases",
        combination:
          "Sensitivity/Specificity + Reading Time + correction/induced-error counts + agreement + MRMC CI",
        perspective:
          "Diagnostic effect, efficiency, reliance, reproducibility, and reader/case uncertainty are reviewed together.",
      },
    ],
  },
};
