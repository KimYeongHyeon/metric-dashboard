import type { Lang } from "../../i18n/LanguageContext";
import type { SynthesisStage } from "./flowStage";

export const SYNTH_STAGE_PROMPT: Record<
  Exclude<SynthesisStage, "compare">,
  Record<Lang, string>
> = {
  reference: {
    ko: "Reference 특징을 두 점 이상 추가하세요.",
    en: "Add at least two reference features.",
  },
  a: {
    ko: "예측 A의 생성 sample을 두 점 이상 추가하세요.",
    en: "Add at least two generated samples for prediction A.",
  },
  b: {
    ko: "예측 B의 생성 sample을 두 점 이상 추가하세요.",
    en: "Add at least two generated samples for prediction B.",
  },
};

export const SYNTH_GATING: Record<Lang, string> = {
  ko: "Reference와 예측 A·B에 각각 두 점을 추가하면 live metric 비교가 열립니다.",
  en: "Add two points to the reference and to predictions A and B to unlock live metrics.",
};

export const SYNTH_THESIS: Record<Lang, string> = {
  ko: "metric마다 앞서는 예측이 달라집니다. scatter와 값을 함께 보세요.",
  en: "Which prediction leads can change with the metric. Read the scatter and values together.",
};
