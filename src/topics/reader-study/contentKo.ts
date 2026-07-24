import type { LearnContent } from "../../types/topic";
import { readerStudyPresetState } from "./presets";

export const readerStudyLearnKo: LearnContent = {
  intro:
    "Reader Test는 같은 판독자가 같은 증례를 AI 없이, 그리고 AI intervention과 함께 판독했을 때 무엇이 달라지는지 묻습니다. concurrent·sequential·triage·second reader·prescreening 중 어떤 workflow를 택하느냐가 측정 항목을 결정합니다. 진단 성능, 효율, AI 수용·무시, 일치도, reader/case 이질성, 주관적 부담은 서로 바꿔 쓸 수 없는 paired outcome이며, 통계 추론에서는 reader와 case를 모두 표본 단위로 유지해야 합니다.",
  sections: [
    {
      id: "assisted-sensitivity-specificity",
      title: "AI 보조 Sensitivity / Specificity",
      formula:
        "\\begin{aligned}\\mathrm{Sensitivity}&=\\frac{TP}{TP+FN}\\\\[4pt]\\mathrm{Specificity}&=\\frac{TN}{TN+FP}\\end{aligned}",
      figure: "reader-diagnostic",
      meaning:
        "Sensitivity와 Specificity는 사전에 정한 의사결정 임계값에서 단독 판독과 AI 보조 판독의 양성 증례 탐지와 음성 증례 배제를 비교합니다.",
      features: [
        "놓친 양성 증례와 새로 생긴 위양성 판단을 분리합니다.",
        "같은 reader–case 관측에서 paired change를 계산할 수 있습니다.",
        "임상 workflow에 맞는 operating threshold를 사전에 고정할 수 있습니다.",
      ],
      caveats: [
        "Sensitivity 상승과 Specificity 하락이 함께 생길 수 있어 어느 한 방향이 전체 workflow를 요약하지 않습니다.",
        "여러 임계값과 endpoint를 검정한다면 multiplicity control을 사전에 정해야 합니다.",
        "Reader Test는 reader와 case가 반복되므로 독립 표본을 가정한 일반 검정을 그대로 쓰면 안 됩니다.",
      ],
      complements:
        "Reading Time, 오류 교정률, Automation-bias rate, MRMC paired effect를 함께 봅니다.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("sensitivity-specificity"),
        spotlightMetric: "sensitivity",
      },
    },
    {
      id: "error-correction-rate",
      title: "오류 교정률 — Error-correction rate",
      formula:
        "\\mathrm{Correction\\ Rate}=\\frac{N(U\\neq Y,\\ A=Y)}{N(U\\neq Y)}",
      figure: "reader-correction",
      meaning:
        "오류 교정률은 단독 판독에서 틀렸던 판단 중 AI 보조 후 최종 판단이 맞게 바뀐 비율입니다.",
      features: [
        "Sequential workflow의 initial→final change를 직접 따라갑니다.",
        "교정 가능한 human error와 끝까지 남은 오류를 나눕니다.",
        "증례 난이도, 판독자군, AI 정오에 따라 층화할 수 있습니다.",
      ],
      caveats: [
        "처음에 맞았던 증례에서 새 오류가 생겨도 높은 값이 나올 수 있습니다.",
        "분모는 판독자 숙련도와 case spectrum에 따라 달라집니다.",
        "최종 교정이 AI 때문인지 판독자 자체 재검토 때문인지는 이 값만으로 알 수 없습니다.",
      ],
      complements:
        "이로운 변화와 해로운 변화를 함께 세기 위해 Automation-bias rate와 AI 수용률을 같이 봅니다.",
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
        "Automation-bias rate는 처음에 맞았지만 AI 보조 후 틀린 판단으로 바뀐 비율이고, AI acceptance는 판독자와 AI가 처음 불일치했을 때 최종적으로 AI를 따른 비율입니다.",
      features: [
        "모든 판단 변화를 한 범주로 합치지 않고 해로운 reliance를 드러냅니다.",
        "AI 제안의 정오와 판독자 행동을 연결합니다.",
        "맞는 AI를 무시한 증례와 틀린 AI를 수용한 증례를 case level에서 검토할 수 있습니다.",
      ],
      caveats: [
        "Acceptance는 품질 판정이 아닙니다. 맞는 제안과 틀린 제안을 수용했을 때의 결과는 다릅니다.",
        "Concurrent workflow에서는 protocol이 단독 판정을 따로 기록하지 않으면 clean baseline이 없습니다.",
        "Binary count는 confidence, localization, 판단 변경 이유를 숨길 수 있습니다.",
      ],
      complements:
        "오류 교정률, Reader–AI agreement, disagreement case의 정성 검토를 함께 봅니다.",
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
        "Reading Time은 같은 reader–case의 단독 판독 시간과 AI intervention 후 판독 시간을 짝지어 효율 변화를 측정합니다.",
      features: [
        "진단 정확도만으로 보이지 않는 workflow burden을 드러냅니다.",
        "Paired trajectory로 시간 변화가 공통적인지 reader마다 다른지 볼 수 있습니다.",
        "초/증례 단위로 임상 해석이 가능합니다.",
      ],
      caveats: [
        "판독시간은 우측 꼬리가 긴 경우가 많아 log transform과 reader random effect가 필요할 수 있습니다.",
        "시간 감소와 새 오류 증가 또는 Sensitivity 하락이 함께 생길 수 있습니다.",
        "UI latency, 교육 효과, case order가 관찰된 차이를 교란할 수 있습니다.",
      ],
      complements:
        "속도를 단독 endpoint로 보지 말고 AI 보조 Sensitivity / Specificity와 NASA-TLX를 같이 봅니다.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("balanced-assistance"),
        spotlightMetric: "readingTime",
      },
    },
    {
      id: "reader-ai-agreement",
      title: "Reader–AI agreement — 관측 일치율과 Cohen’s κ",
      formula:
        "\\kappa=\\frac{p_o-p_e}{1-p_e}",
      figure: "reader-agreement",
      meaning:
        "관측 일치율은 판독자와 AI 판단이 같은 비율이고, Cohen’s κ는 두 판단의 주변 양성률로 기대되는 우연 일치를 뺍니다.",
      features: [
        "Raw matching과 관측 marginal에서 기대되는 agreement를 구분합니다.",
        "Reader–AI disagreement는 complementary error를 검토할 증례를 찾습니다.",
        "Inter-reader와 intra-reader 변형으로 session 간 재현성을 볼 수 있습니다.",
      ],
      caveats: [
        "κ는 유병률과 marginal imbalance에 민감하므로 관측 일치율을 함께 표시해야 합니다.",
        "Agreement는 correctness가 아닙니다. 두 판단이 같은 오답일 수 있습니다.",
        "3명 이상 rater 또는 연속형 rating에는 Fleiss κ나 ICC가 더 적절할 수 있습니다.",
      ],
      complements:
        "Reference 기반 accuracy와 오류 교정/automation-bias transition count를 함께 봅니다.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("balanced-assistance"),
        spotlightMetric: "kappa",
      },
    },
    {
      id: "mrmc-paired-effect",
      title: "Paired effect와 MRMC 추론",
      formula:
        "Y_{rc}=\\mu+\\tau_{\\mathrm{AI}}+R_r+C_c+(RC)_{rc}+\\varepsilon_{rc}",
      figure: "reader-mrmc",
      meaning:
        "MRMC 또는 mixed-effects 분석은 reader variance, case variance, 상관 구조를 유지하면서 AI condition effect를 추정합니다.",
      features: [
        "모든 관측이 독립이라고 가정하지 않고 reader와 case를 모두 표본 단위로 사용합니다.",
        "Reader-level과 case-level heterogeneity를 분석할 수 있습니다.",
        "Controlled Reader Test의 paired·crossover·washout 설계와 맞습니다.",
      ],
      caveats: [
        "이 dashboard는 descriptive paired effect만 계산합니다. 유효한 confidence interval은 사전 지정한 MRMC 또는 mixed model이 필요합니다.",
        "Reader 수가 적으면 case가 많아도 reader 모집단 일반화가 제한됩니다.",
        "Power planning에는 reader 수, case 수, effect size, correlation, multiplicity가 함께 들어가야 합니다.",
      ],
      complements:
        "Endpoint에 맞는 방법을 씁니다. reader-level AUROC는 MRMC, PPV/NPV는 clustered bootstrap, Reading Time은 LMM, AI acceptance는 mixed logistic regression이 대응합니다.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("reader-heterogeneity"),
        spotlightMetric: "pairedAccuracy",
      },
    },
    {
      id: "subjective-workload",
      title: "Workload도 짝지어 비교한다 — NASA-TLX와 ordinal rating",
      formula:
        "\\mathrm{Raw\\ TLX}=\\frac{1}{6}\\sum_{d=1}^{6}x_d",
      figure: "reader-workload",
      meaning:
        "NASA-TLX는 정신·신체·시간·수행·노력·좌절 rating을 요약하고, Likert item은 objective reference가 불완전할 때 사용성·신뢰·현실성·유용성을 직접 묻습니다.",
      features: [
        "Performance endpoint가 측정하지 않는 부담과 수용성을 드러냅니다.",
        "더 빠르거나 더 정확한 workflow가 채택되지 않는 이유를 설명할 수 있습니다.",
        "정답 기준이 불완전한 image synthesis·denoising 등의 task에도 적용할 수 있습니다.",
      ],
      caveats: [
        "Likert item은 ordinal입니다. 분포나 중앙값을 보고하고 필요하면 ordinal 또는 비모수 분석을 사용합니다.",
        "질문 문구, scale anchor, 조사 시점도 measurement의 일부입니다.",
        "Self-report는 진단 성능이나 직접 관찰한 workflow behavior를 대신하지 않습니다.",
      ],
      complements:
        "NASA-TLX 또는 Likert rating을 Reading Time, 진단 endpoint, acceptance behavior와 함께 봅니다.",
      miniSim: {
        kind: "reader-study-paired",
        initialState: readerStudyPresetState("reader-heterogeneity"),
        spotlightMetric: "workload",
      },
    },
  ],
  complementarity: {
    intro:
      "Reader Test에서는 진단 성능, 효율, reliance, agreement, burden이 서로 다른 방향으로 움직일 수 있으므로 여러 outcome을 함께 봅니다.",
    pairs: [
      {
        blindSpot: "교정된 오류만 보면 새로 생긴 오류가 숨음",
        blindMetric: "오류 교정률",
        caughtBy: "Automation-bias rate",
      },
      {
        blindSpot: "정확도만 보면 workflow burden이 숨음",
        blindMetric: "AI 보조 Sensitivity / Specificity",
        caughtBy: "Reading Time + NASA-TLX",
      },
      {
        blindSpot: "일치가 같은 오답일 수 있음",
        blindMetric: "Cohen’s κ",
        caughtBy: "Reference 기반 accuracy + disagreement review",
      },
      {
        blindSpot: "평균 변화가 reader/case heterogeneity를 숨김",
        blindMetric: "Pooled paired effect",
        caughtBy: "MRMC + reader-level·case-level 분석",
      },
    ],
    benchmarks: [
      {
        name: "Controlled Reader Test 보고",
        task: "같은 증례에서 단독 판독과 AI 보조 판독 비교",
        combination:
          "Sensitivity/Specificity + Reading Time + 오류 교정/새 오류 count + agreement + MRMC CI",
        perspective:
          "진단 효과, 효율, reliance, 재현성, reader/case uncertainty를 함께 검토합니다.",
      },
    ],
  },
};
