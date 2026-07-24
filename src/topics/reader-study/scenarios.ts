import type { Scenario } from "../../types/topic";
import { readerStudyPresetState } from "./presets";

export const readerStudyScenarios: Scenario[] = [
  {
    id: "sequential-report-generation",
    title: "Sequential report drafting: speed and corrections separate",
    clinical: {
      situation:
        "Radiologists first interpret a chest radiograph and then revise an AI-generated report draft.",
      modality: "Chest radiography report generation",
      atStake:
        "The draft may reduce reading time and recover missed findings, but it can also introduce or reinforce an incorrect statement.",
      consequence:
        "The same paired sessions can move sensitivity, specificity, correction rate, and reading time in different directions.",
    },
    state: readerStudyPresetState("balanced-assistance"),
    teachingPoint:
      "AI-assisted reading leads on sensitivity and time, while unaided reading leads on specificity in this teaching state. The transition counts show both corrected and newly induced errors.",
    reference:
      "Source PPT slide 13: Hong et al., Radiology 2025, “Value of using a generative AI model in chest radiography reporting: a reader study” (5 readers, 758 CXR, 4-week washout).",
  },
  {
    id: "concurrent-prognosis",
    title: "Concurrent prognosis support: subgroup effects remain visible",
    clinical: {
      situation:
        "Clinicians view an AI-predicted survival curve while estimating recurrence risk.",
      modality: "Colorectal liver metastasis prognosis",
      atStake:
        "The effect may differ by experience and time horizon even when the overall paired estimate changes.",
      consequence:
        "A pooled mean can hide a reader who benefits and another who follows incorrect suggestions.",
    },
    state: readerStudyPresetState("reader-heterogeneity"),
    teachingPoint:
      "The two readers have different paired trajectories. Aggregate accuracy, time, and workload should be interpreted with reader-level and case-level heterogeneity.",
    reference:
      "Source PPT slide 14: Chen et al., npj Digital Medicine 2026, “Impact of an AI prognostic tool on clinician performance in colorectal liver metastases” (12 readers, 166 cases, 5-week washout).",
  },
  {
    id: "automation-bias",
    title: "AI disagreement: corrections and induced errors coexist",
    clinical: {
      situation:
        "Readers can revise their initial diagnosis after seeing an AI suggestion on the same case.",
      modality: "Diagnostic imaging",
      atStake:
        "Accepting a correct suggestion can recover an error; accepting a wrong suggestion can overturn a correct decision.",
      consequence:
        "A single acceptance percentage cannot distinguish appropriate reliance from automation bias.",
    },
    state: readerStudyPresetState("automation-bias"),
    teachingPoint:
      "The same readers accept correct and incorrect AI suggestions. Error-correction rate, automation-bias rate, observed agreement, and reference-based accuracy answer different questions.",
    reference:
      "Source PPT slide 8: Lee et al., Radiology 2023; case-level heterogeneity examples from Kim et al., Radiology: Artificial Intelligence 2024 and Yu et al., Nature Medicine 2024.",
  },
  {
    id: "subjective-workload",
    title: "Reference-limited task: objective and subjective endpoints",
    clinical: {
      situation:
        "Readers assess synthesized, denoised, or super-resolved images where a definitive target image may be unavailable.",
      modality: "Medical image synthesis and enhancement",
      atStake:
        "Pixel metrics can diverge from perceived diagnostic utility, realism, trust, or reading burden.",
      consequence:
        "Ordinal ratings and NASA-TLX add a different measurement axis, but their scale and analysis must be prespecified.",
    },
    state: readerStudyPresetState("sensitivity-specificity"),
    teachingPoint:
      "The objective paired table can point in different directions across sensitivity, specificity, time, and workload; ordinal ratings add context rather than replacing those endpoints.",
    reference:
      "Source PPT slide 17: Likert scales, NASA-TLX, and acceptance/trust questionnaires for tasks with incomplete reference criteria.",
  },
];
