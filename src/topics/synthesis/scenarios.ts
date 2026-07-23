import type { Scenario } from "../../types/topic";
import { presetState } from "./scenarioData";

export const synthesisScenarios: Scenario[] = [
  {
    id: "rare-lesion-mode-coverage",
    title: "Rare-lesion generation: one mode stays uncovered",
    clinical: {
      situation: "Synthetic contrast-enhanced lesion cohort for algorithm development",
      modality: "Brain MRI generation",
      atStake: "The generated set is expected to represent common and rare lesion appearances.",
      consequence: "A model can keep samples near one reference mode while leaving another mode uncovered.",
    },
    state: presetState("mode-collapse"),
    teachingPoint:
      "A leads on Generative Precision while B leads on FID, KID, and Generative Recall; fidelity and coverage point to different samples.",
    reference:
      "PPT slides 11–12 and 16–17; Kynkäänniemi et al., NeurIPS 2019.",
  },
  {
    id: "screening-off-support",
    title: "Synthetic screening cohort: outliers versus coherent shift",
    clinical: {
      situation: "Synthetic images augment a screening training set",
      modality: "Chest radiography generation",
      atStake: "Both support coverage and off-manifold samples can change the downstream cohort.",
      consequence: "A few unsupported samples and a coherent feature shift affect the summaries differently.",
    },
    state: presetState("outliers-vs-shift"),
    teachingPoint:
      "B leads on FID, while A leads on KID and both support metrics under this finite sample; the estimator and support definition must be named.",
    reference: "PPT slides 16–17; Bińkowski et al., ICLR 2018.",
  },
  {
    id: "translation-bridge",
    title: "Unpaired translation: a bridge between real modes",
    clinical: {
      situation: "Unpaired source-to-target modality translation",
      modality: "CT-to-MR translation",
      atStake: "Global target appearance should not be achieved by unsupported intermediate anatomy.",
      consequence: "Moment alignment can coexist with samples that lie between reference modes.",
    },
    state: presetState("bridge-vs-edge"),
    teachingPoint:
      "A leads on Generative Recall, while B leads on FID, KID, and Generative Precision; the scatter reveals bridge samples that scalar moments compress.",
    reference: "PPT slides 13, 16, 18, and 24.",
  },
  {
    id: "small-sample-kid",
    title: "Small validation batch: FID and KID separate",
    clinical: {
      situation: "Two restoration models are compared on a small held-out batch",
      modality: "Low-field to high-field MRI synthesis",
      atStake: "Finite-sample estimates are being used to choose which failure cases to review.",
      consequence: "The unbiased KID estimate can be negative and can rank samples differently from support metrics.",
    },
    state: presetState("finite-sample"),
    teachingPoint:
      "A leads on FID, KID, and Generative Recall while B leads on Generative Precision; sample count and estimator convention remain part of the result.",
    reference:
      "PPT slides 11–12 and 18; Chong & Forsyth, CVPR 2020.",
  },
];
