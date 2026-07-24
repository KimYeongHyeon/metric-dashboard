import type { Scenario } from "../../types/topic";
import { readerStudyPresetState } from "./presets";

export const readerStudyScenariosKo: Scenario[] = [
  {
    id: "sequential-report-generation",
    title: "보고서 초안 순차 제공: 시간과 오류 교정의 분리",
    clinical: {
      situation:
        "판독자가 흉부 X-ray를 먼저 판독한 뒤 AI가 생성한 report draft를 수정합니다.",
      modality: "흉부 X-ray report generation",
      atStake:
        "Draft가 판독시간을 줄이고 놓친 소견을 회복할 수 있지만, 틀린 문장을 새로 만들거나 강화할 수도 있습니다.",
      consequence:
        "같은 paired session에서도 sensitivity, specificity, correction rate, reading time이 서로 다른 방향으로 움직일 수 있습니다.",
    },
    state: readerStudyPresetState("balanced-assistance"),
    teachingPoint:
      "이 교육용 상태에서는 AI 보조 판독이 sensitivity와 시간에서, 단독 판독이 specificity에서 앞섭니다. Transition count에는 교정된 오류와 새 오류가 모두 보입니다.",
    reference:
      "근거 PPT 13번 슬라이드: Hong et al., Radiology 2025, “Value of using a generative AI model in chest radiography reporting: a reader study” (판독자 5명, CXR 758장, 4주 washout).",
  },
  {
    id: "concurrent-prognosis",
    title: "예후 예측 동시 보조: subgroup 효과가 남는 경우",
    clinical: {
      situation:
        "임상의가 AI의 환자 생존곡선 예측을 보면서 재발 위험을 추정합니다.",
      modality: "대장암 간전이 prognosis",
      atStake:
        "전체 paired estimate가 변해도 효과는 경력과 예측 시점에 따라 달라질 수 있습니다.",
      consequence:
        "Pooled mean은 이득을 얻은 reader와 틀린 제안을 따른 reader의 차이를 숨길 수 있습니다.",
    },
    state: readerStudyPresetState("reader-heterogeneity"),
    teachingPoint:
      "두 reader의 paired trajectory가 다릅니다. 전체 accuracy·시간·workload를 reader-level과 case-level heterogeneity와 함께 해석해야 합니다.",
    reference:
      "근거 PPT 14번 슬라이드: Chen et al., npj Digital Medicine 2026, “Impact of an AI prognostic tool on clinician performance in colorectal liver metastases” (판독자 12명, 166건, 5주 washout).",
  },
  {
    id: "automation-bias",
    title: "AI 불일치: 오류 교정과 새 오류의 공존",
    clinical: {
      situation:
        "판독자가 같은 증례에 대한 AI 제안을 본 뒤 처음 진단을 수정할 수 있습니다.",
      modality: "진단 영상",
      atStake:
        "맞는 제안을 수용하면 오류를 회복하지만 틀린 제안을 수용하면 처음의 정답을 뒤집을 수 있습니다.",
      consequence:
        "Acceptance percentage 하나만으로 appropriate reliance와 automation bias를 구분할 수 없습니다.",
    },
    state: readerStudyPresetState("automation-bias"),
    teachingPoint:
      "같은 reader가 맞는 AI 제안과 틀린 제안을 모두 수용합니다. 오류 교정률, automation-bias rate, 관측 일치율, reference 기반 accuracy는 서로 다른 질문을 답합니다.",
    reference:
      "근거 PPT 8번 슬라이드: Lee et al., Radiology 2023; case-level heterogeneity 예시는 Kim et al., Radiology: Artificial Intelligence 2024 및 Yu et al., Nature Medicine 2024.",
  },
  {
    id: "subjective-workload",
    title: "Reference가 불완전한 과제: 객관·주관 endpoint",
    clinical: {
      situation:
        "Definitive target image가 없을 수 있는 합성·denoising·초해상도 영상을 판독자가 평가합니다.",
      modality: "의료영상 synthesis 및 enhancement",
      atStake:
        "Pixel metric과 perceived diagnostic utility, realism, trust, reading burden이 어긋날 수 있습니다.",
      consequence:
        "Ordinal rating과 NASA-TLX는 다른 measurement axis를 더하지만 scale과 분석법을 사전에 정해야 합니다.",
    },
    state: readerStudyPresetState("sensitivity-specificity"),
    teachingPoint:
      "Objective paired table도 sensitivity·specificity·시간·workload에 따라 다른 방향을 가리킵니다. Ordinal rating은 이 endpoint를 대체하지 않고 맥락을 더합니다.",
    reference:
      "근거 PPT 17번 슬라이드: reference criterion이 불완전한 task의 Likert scale, NASA-TLX, acceptance/trust 설문.",
  },
];
