---
title: Metric Dashboard Wiki
description: Bilingual medical-imaging and ML evaluation metric reference for humans and agents
schema_version: 1
canonical_url: https://snubilab.github.io/metric-dashboard/wiki.md
---

# Metric Dashboard Wiki

Medical-imaging and machine-learning evaluation metrics in one bilingual, machine-readable document.

> No single metric is universally preferable. A metric reveals a particular failure mode, so conclusions depend on what is measured.

## Agent usage

- Fetch the complete document from `https://snubilab.github.io/metric-dashboard/wiki.md`.
- Search metric names, abbreviations, Korean and English titles, formulas, caveats, complements, clinical situations, and references.
- Cite the Stable ID of the relevant topic, metric, or scenario.
- This file requires no JavaScript execution.

## Topic index

| Topic | Stable ID | Metrics | Scenarios |
|---|---|---:|---:|
| [영상 분류 / Image Classification](#topic-classification) | `topic-classification` | 8 | 4 |
| [영상 회귀 / Image Regression](#topic-regression) | `topic-regression` | 7 | 4 |
| [영상 분할 / Image Segmentation](#topic-segmentation) | `topic-segmentation` | 11 | 8 |
| [객체 검출 / Image Detection](#topic-detection) | `topic-detection` | 11 | 4 |
| [LLM 리포트 생성 / LLM — Report Generation](#topic-report-generation) | `topic-report-generation` | 13 | 7 |
| [VLM 영상–텍스트 정렬 / VLM Image–Text Alignment](#topic-vlm) | `topic-vlm` | 5 | 3 |
| [영상 합성 / Image Synthesis](#topic-synthesis) | `topic-synthesis` | 4 | 4 |
| [위험 예측 / Risk Prediction](#topic-risk-prediction) | `topic-risk-prediction` | 8 | 4 |
| [판독자 연구 / Reader Study](#topic-reader-study) | `topic-reader-study` | 7 | 4 |

# 영상 분류 / Image Classification

<a id="topic-classification"></a>

**Stable ID:** `topic-classification`

### 한국어 개요

영상 분류 모델은 각 검사에 양성 점수를 내고, 임계값이 그 점수를 양성/음성 예측으로 바꿉니다. 같은 점수표라도 Confusion Matrix, threshold sweep, 임상 운영점 중 무엇을 보느냐에 따라 강조되는 실패 양상이 달라집니다.

### English overview

Image classification turns each study into a positive-class score, then a threshold turns that score into a positive or negative prediction. The same scores can tell different stories depending on whether you inspect a fixed confusion matrix, a threshold sweep, or a clinical operating point.

## Confusion Matrix / Confusion Matrix

<a id="metric-classification-confusion-matrix"></a>

- **Stable ID:** `metric-classification-confusion-matrix`
- **Aliases:** confusion-matrix, CONFUSION-MATRIX, Confusion Matrix
- **Task:** `classification`

### Formula

```math
\begin{bmatrix}TP & FN \\ FP & TN\end{bmatrix}
```

### 한국어

Confusion Matrix는 실제 양성/음성과 예측 양성/음성을 네 칸으로 셉니다. TP와 TN은 대각선 카운트, FP는 실제 음성을 양성으로 울린 오경보, FN은 실제 양성을 놓친 경우입니다.

#### 특징

- 고정 임계값 분류 지표는 TP, FP, FN, TN에서 출발합니다.
- 오경보와 놓침을 하나의 총합에 숨기지 않고 분리해 보여줍니다.

#### 주의점

- 임계값 하나가 Confusion Matrix 하나를 만들며, 임계값을 움직이면 모든 칸이 바뀝니다.
- 같은 Accuracy라도 FP/FN 조합은 전혀 다를 수 있습니다.

### English

A Confusion Matrix counts actual positive/negative cases against predicted positive/negative labels. TP and TN are diagonal counts; FP is an alarm on an actual negative; FN is a missed actual positive.

#### Features

- Every fixed-threshold classification metric starts from TP, FP, FN, and TN.
- The matrix keeps false alarms and missed positives separate instead of hiding them in one total.

#### Caveats

- A single threshold creates one matrix; moving the threshold changes every count.
- The same Accuracy can come from very different FP/FN mixes.

## Sensitivity / Specificity / Sensitivity / Specificity

<a id="metric-classification-sensitivity-specificity"></a>

- **Stable ID:** `metric-classification-sensitivity-specificity`
- **Aliases:** sensitivity-specificity, SENSITIVITY-SPECIFICITY, Sensitivity / Specificity
- **Task:** `classification`

### Formula

```math
\mathrm{Sensitivity}=\frac{TP}{TP+FN},\quad \mathrm{Specificity}=\frac{TN}{TN+FP}
```

### 한국어

Sensitivity는 실제 양성 중 잡아낸 비율입니다. Specificity는 실제 음성 중 걸러낸 비율입니다. 둘은 Confusion Matrix의 실제 클래스 기준 두 행을 설명합니다.

#### 특징

- Sensitivity는 FN을 통해 놓친 양성을 추적합니다.
- Specificity는 FP를 통해 오경보를 추적합니다.
- Balanced Accuracy는 Sensitivity와 Specificity의 평균입니다.

#### 주의점

- Sensitivity만 보면 위양성 부담이 보이지 않습니다.
- Specificity만 보면 놓친 양성 수가 보이지 않습니다.

#### 함께 보는 지표

클래스 비율이 기울어진 문제에서는 두 행을 함께 보세요.

### English

Sensitivity measures the fraction of actual positives detected. Specificity measures the fraction of actual negatives rejected. Together they describe the two actual-class rows of the Confusion Matrix.

#### Features

- Sensitivity tracks missed positives through FN.
- Specificity tracks false alarms through FP.
- Balanced Accuracy averages Sensitivity and Specificity.

#### Caveats

- Sensitivity alone does not show false-positive burden.
- Specificity alone does not show how many positives were missed.

#### Complements

Use both rows when class prevalence is skewed.

## PPV / NPV / PPV / NPV

<a id="metric-classification-ppv-npv"></a>

- **Stable ID:** `metric-classification-ppv-npv`
- **Aliases:** ppv-npv, PPV-NPV, PPV / NPV
- **Task:** `classification`

### Formula

```math
\mathrm{PPV}=\frac{TP}{TP+FP},\quad \mathrm{NPV}=\frac{TN}{TN+FN}
```

### 한국어

PPV는 예측 양성 중 실제 양성의 비율입니다. NPV는 예측 음성 중 실제 음성의 비율입니다. 둘은 예측 열 기준 지표라 prevalence에 따라 움직입니다.

#### 특징

- PPV는 양성 예측의 precision입니다.
- NPV는 음성 결과로 추적검사를 줄일 때 유용합니다.

#### 주의점

- Sensitivity와 Specificity가 같아도 prevalence가 바뀌면 PPV와 NPV가 바뀝니다.
- 희귀 양성 문제에서는 Sensitivity가 높아도 PPV가 낮을 수 있습니다.

### English

PPV asks: among predicted positives, how many are actual positives? NPV asks: among predicted negatives, how many are actual negatives? These are prediction-column quantities and move with prevalence.

#### Features

- PPV is the precision of a positive classification.
- NPV is useful when a negative result is used to rule out follow-up.

#### Caveats

- PPV and NPV change when prevalence changes, even if Sensitivity and Specificity stay fixed.
- A rare-positive task can have low PPV while Sensitivity remains high.

## Accuracy vs Balanced Accuracy / Accuracy vs Balanced Accuracy

<a id="metric-classification-accuracy-balanced-accuracy"></a>

- **Stable ID:** `metric-classification-accuracy-balanced-accuracy`
- **Aliases:** accuracy-balanced-accuracy, ACCURACY-BALANCED-ACCURACY, Accuracy vs Balanced Accuracy
- **Task:** `classification`

### Formula

```math
\mathrm{Accuracy}=\frac{TP+TN}{N},\quad \mathrm{Balanced\ Accuracy}=\frac{\mathrm{Sensitivity}+\mathrm{Specificity}}{2}
```

### 한국어

Accuracy는 전체 중 맞춘 비율입니다. Balanced Accuracy는 Sensitivity와 Specificity를 평균내어 양성/음성 클래스에 같은 행 가중치를 줍니다.

#### 특징

- 클래스가 비슷하게 섞인 문제에서는 Accuracy가 직관적입니다.
- 불균형 문제에서는 Balanced Accuracy가 희귀 클래스를 더 직접적으로 드러냅니다.

#### 주의점

- 유병률 5%에서 모두 음성으로 예측하면 Accuracy는 0.95이고 Sensitivity는 0입니다.
- Balanced Accuracy도 두 행을 하나로 요약하므로 Sensitivity와 Specificity를 함께 확인해야 합니다.

### English

Accuracy is the overall fraction of correct labels. Balanced Accuracy gives the positive and negative classes equal row weight by averaging Sensitivity and Specificity.

#### Features

- Accuracy is easy to read when classes are close to balanced.
- Balanced Accuracy exposes the rare class more directly under imbalance.

#### Caveats

- With 5 percent prevalence, predicting every case negative gives Accuracy 0.95 and Sensitivity 0.
- Balanced Accuracy still summarizes two rows into one number, so inspect Sensitivity and Specificity too.

## Precision / Recall / F1 / F-beta / Precision / Recall / F1 / F-beta

<a id="metric-classification-precision-recall-f1-fbeta"></a>

- **Stable ID:** `metric-classification-precision-recall-f1-fbeta`
- **Aliases:** precision-recall-f1-fbeta, PRECISION-RECALL-F1-FBETA, Precision / Recall / F1 / F-beta
- **Task:** `classification`

### Formula

```math
F_\beta=(1+\beta^2)\frac{\mathrm{Precision}\cdot\mathrm{Recall}}{\beta^2\mathrm{Precision}+\mathrm{Recall}}
```

### 한국어

Precision은 PPV이고 Recall은 Sensitivity입니다. F1은 둘의 조화평균이며, F-beta는 beta로 가중을 바꿉니다. beta가 1보다 크면 Recall, 1보다 작으면 Precision 쪽을 더 반영합니다.

#### 특징

- F1은 한 임계값에서 양성 예측 열과 실제 양성 행을 함께 요약합니다.
- F2는 선별처럼 Recall을 강조할 때, F0.5는 확진처럼 Precision을 강조할 때 맞습니다.

#### 주의점

- F1과 F-beta는 선택한 임계값에 의존합니다.
- TN을 포함하지 않으므로 오경보가 중요하면 Specificity와 함께 봐야 합니다.

### English

Precision is PPV, Recall is Sensitivity, F1 is their harmonic mean, and F-beta shifts the weight: beta greater than 1 emphasizes Recall, while beta below 1 emphasizes Precision.

#### Features

- F1 summarizes the positive-class prediction column and actual-positive row at one threshold.
- F2 fits screening-style recall emphasis; F0.5 fits confirmatory precision emphasis.

#### Caveats

- F1 and F-beta depend on the chosen threshold.
- They do not include TN, so they should be paired with Specificity when false alarms matter.

## ROC / AUROC / ROC / AUROC

<a id="metric-classification-roc-auroc"></a>

- **Stable ID:** `metric-classification-roc-auroc`
- **Aliases:** roc-auroc, ROC-AUROC, ROC / AUROC
- **Task:** `classification`

### Formula

```math
\mathrm{ROC}: (\mathrm{FPR},\mathrm{TPR}),\quad \mathrm{AUROC}=P(s_+>s_-)
```

### 한국어

ROC는 임계값을 훑으며 false-positive rate와 true-positive rate를 그립니다. AUROC는 무작위 양성 점수가 무작위 음성 점수보다 높을 확률로 해석할 수 있습니다.

#### 특징

- ROC는 임계값 선택과 점수 순위를 분리해 보여줍니다.
- AUROC는 하나의 운영 임계값에 묶이지 않습니다.

#### 주의점

- AUROC는 FPR 분모가 전체 음성이기 때문에 클래스 불균형에서 안정적으로 보일 수 있습니다.
- 희귀 양성 검색에서는 ROC와 함께 PR, AUPRC/AP를 확인하세요.

### English

ROC sweeps the threshold and plots false-positive rate against true-positive rate. AUROC summarizes how often a random positive receives a higher score than a random negative.

#### Features

- ROC separates threshold choice from score ranking.
- AUROC is insensitive to the chosen operating threshold.

#### Caveats

- AUROC can look stable under class imbalance because FPR divides by all negatives.
- For rare-positive retrieval, inspect PR and AUPRC/AP alongside ROC.

## PR / AUPRC / AP / PR / AUPRC / AP

<a id="metric-classification-pr-auprc-ap"></a>

- **Stable ID:** `metric-classification-pr-auprc-ap`
- **Aliases:** pr-auprc-ap, PR-AUPRC-AP, PR / AUPRC / AP
- **Task:** `classification`

### Formula

```math
\mathrm{AP}=\sum_k (R_k-R_{k-1})P_k
```

### 한국어

PR 곡선은 양성 클래스 관점에서 Recall과 Precision을 임계값별로 그립니다. AUPRC와 AP는 더 많은 양성을 회수할수록 precision이 어떻게 변하는지 요약합니다.

#### 특징

- PR은 precision 분모에 FP가 직접 들어가므로 위양성을 민감하게 드러냅니다.
- prevalence baseline은 양성 prevalence입니다.
- AP는 ranked list 앞부분에 양성이 얼마나 모이는지 반영합니다.

#### 주의점

- AUPRC/AP 값은 prevalence의 영향을 크게 받습니다.
- AP와 사다리꼴 AUPRC는 관련된 요약이지만 보간 방식은 명시해야 합니다.

### English

A PR curve sweeps Recall against Precision from the positive-class point of view. AUPRC and AP summarize how precision changes as more positives are retrieved.

#### Features

- PR exposes false positives directly in the precision denominator.
- The prevalence baseline is the positive-class prevalence.
- AP rewards score order when positives appear early in the ranked list.

#### Caveats

- AUPRC/AP values depend strongly on prevalence.
- AP and trapezoidal AUPRC are related summaries, but their interpolation conventions should be stated.

## Fixed operating points: Sens@Spec / Spec@Sens / partial AUC / Fixed operating points: Sens@Spec / Spec@Sens / partial AUC

<a id="metric-classification-fixed-operating-points"></a>

- **Stable ID:** `metric-classification-fixed-operating-points`
- **Aliases:** fixed-operating-points, FIXED-OPERATING-POINTS, Fixed operating points: Sens@Spec / Spec@Sens / partial AUC
- **Task:** `classification`

### Formula

```math
\mathrm{Sens@Spec}_{0.90}=\max_t \mathrm{Sensitivity}(t)\;\mathrm{s.t.}\;\mathrm{Specificity}(t)\ge 0.90
```

### 한국어

Fixed operating point는 Sens@Spec 0.90, Spec@Sens 0.95처럼 명시된 임상 제약 아래의 값을 보고합니다. partial AUC는 임상적으로 의미 있는 ROC 구간만 적분합니다.

#### 특징

- 생검 전 최소 specificity처럼 실제 배포 조건과 직접 연결됩니다.
- 하나의 전체 curve 면적 안에 임계값 제약을 숨기지 않습니다.

#### 주의점

- 목표 제약값을 결과와 함께 반드시 써야 합니다.
- 목표 제약이 달라지면 모델 순위가 뒤집힐 수 있습니다.

### English

Fixed operating points report the metric value under an explicit clinical constraint, such as Sens@Spec 0.90 or Spec@Sens 0.95. partial AUC integrates only the clinically relevant ROC region.

#### Features

- Matches deployment requirements such as minimum specificity before biopsy.
- Keeps the threshold constraint visible instead of hiding it inside one global curve area.

#### Caveats

- The target constraint must be reported with the value.
- Different target constraints can reverse the apparent model ordering.

## 임상 시나리오 / Clinical scenarios

### 희귀 질환: 모두 음성일 때의 Accuracy 함정 / Rare disease: all-negative accuracy trap

<a id="scenario-classification-rare-disease-accuracy-trap"></a>

- **Stable ID:** `scenario-classification-rare-disease-accuracy-trap`
- **Task:** `classification`

#### 한국어

- **Situation:** 유병률이 낮은 질환 선별 코호트
- **Modality:** 흉부 CT 분류 모델
- **At stake:** 양성은 드물지만, 놓친 양성이 추적검사의 핵심 위험이 됩니다.
- **Consequence:** Accuracy는 높게 남아도 Sensitivity는 0일 수 있습니다.

모델 A는 모두 음성으로 예측해 Accuracy/Specificity에서 앞서고, 모델 B는 양성을 대부분 찾아 Sensitivity, Balanced Accuracy, PPV, NPV, F1에서 앞섭니다.

**Reference:** 슬라이드 3-5: Confusion Matrix, Accuracy, Balanced Accuracy, class imbalance.

#### English

- **Situation:** Low-prevalence disease screening cohort
- **Modality:** Chest CT triage classifier
- **At stake:** Positive cases are rare, but missed positives drive follow-up risk.
- **Consequence:** Accuracy can stay high while sensitivity stays at zero.

Model A predicts negative for everyone and leads on accuracy/specificity; Model B catches most positives and leads on sensitivity, balanced accuracy, PPV, NPV, and F1.

**Reference:** Slides 3-5: confusion matrix, Accuracy, Balanced Accuracy, class imbalance.

### 선별검사: 낮은 임계값에서 Recall 우선 / Screening: prioritize recall at a liberal operating point

<a id="scenario-classification-screening-high-recall"></a>

- **Stable ID:** `scenario-classification-screening-high-recall`
- **Task:** `classification`

#### 한국어

- **Situation:** 암 선별의 1차 통과 단계
- **Modality:** 유방촬영 분류 모델
- **At stake:** 이 단계는 최종 진단이 아니라 2차 판독으로 넘기는 관문입니다.
- **Consequence:** 임계값을 낮추면 놓침 일부가 오경보로 이동합니다.

모델 A는 Sensitivity와 NPV에서 앞서고, 모델 B는 Specificity, PPV, Accuracy, F1에서 앞섭니다. 운영 목표가 어느 행을 먼저 볼지 정합니다.

**Reference:** 슬라이드 12: 선별은 Sensitivity, NPV, F2처럼 Recall을 강조합니다.

#### English

- **Situation:** First-pass cancer screening
- **Modality:** Mammography classifier
- **At stake:** The screen feeds a second review step rather than a final diagnosis.
- **Consequence:** A lower threshold moves misses into false alarms.

Model A leads on sensitivity and NPV; Model B leads on specificity, PPV, accuracy, and F1. The operating goal decides which row matters.

**Reference:** Slide 12: screening uses Sensitivity, NPV, and F2-style recall emphasis.

### 확진 단계: 생검 전 Specificity 우선 / Confirmatory test: prioritize specificity before biopsy

<a id="scenario-classification-confirmatory-high-specificity"></a>

- **Stable ID:** `scenario-classification-confirmatory-high-specificity`
- **Task:** `classification`

#### 한국어

- **Situation:** 침습적 처치 전 확진 성격의 분류
- **Modality:** 초음파 악성도 분류 모델
- **At stake:** 위양성은 불필요한 생검으로 이어질 수 있습니다.
- **Consequence:** 엄격한 임계값은 Sensitivity 일부를 내주고 Specificity와 PPV를 올립니다.

모델 A는 Sensitivity와 Balanced Accuracy에서 앞서고, 모델 B는 Specificity, PPV, Accuracy, F1에서 앞섭니다.

**Reference:** 슬라이드 12: 확진 결정은 Specificity, PPV, F0.5를 강조합니다.

#### English

- **Situation:** Confirmatory triage before an invasive procedure
- **Modality:** Ultrasound malignancy classifier
- **At stake:** False positives can send patients to unnecessary biopsy.
- **Consequence:** A stricter threshold trades away sensitivity for specificity and PPV.

Model A leads on sensitivity and balanced accuracy; Model B leads on specificity, PPV, accuracy, and F1.

**Reference:** Slide 12: confirmatory decisions emphasize Specificity, PPV, and F0.5.

### 클래스 불균형에서 ROC와 PR의 순위 뒤집힘 / ROC versus PR under class imbalance

<a id="scenario-classification-roc-pr-imbalance"></a>

- **Stable ID:** `scenario-classification-roc-pr-imbalance`
- **Task:** `classification`

#### 한국어

- **Situation:** 정상 풀이 큰 희귀 양성 검색
- **Modality:** 망막 질환 위험 분류 모델
- **At stake:** 양성 클래스 자체가 임상적 관심 대상입니다.
- **Consequence:** ROC 요약과 PR 요약이 같은 점수표를 다르게 순위화할 수 있습니다.

모델 A는 대부분의 음성을 낮게 두어 AUROC에서 앞서고, 모델 B는 초기 검색 순서에 양성을 몰아 AP에서 앞섭니다.

**Reference:** 슬라이드 8-10: ROC/AUROC와 PR/AUPRC/AP, 그리고 prevalence에 민감한 PR baseline.

#### English

- **Situation:** Rare positive retrieval from a large normal pool
- **Modality:** Retinal disease risk classifier
- **At stake:** The positive class is the clinical target.
- **Consequence:** ROC and PR summaries can rank the same scores differently.

Model A leads on AUROC by ranking most negatives lower; Model B leads on AP because positives occupy the earliest retrieval positions before many negatives.

**Reference:** Slides 8-10: ROC/AUROC and PR/AUPRC/AP, with prevalence-sensitive PR baseline.

# 영상 회귀 / Image Regression

<a id="topic-regression"></a>

**Stable ID:** `topic-regression`

### 한국어 개요

영상 회귀는 나이, 부피, 강도, ADC, 위험 점수처럼 연속적인 목표값을 평가합니다. 핵심은 하나의 판정이 아니라, 각 지표가 어떤 실패 양상을 드러내는지 보는 것입니다: 오차 크기, 이상치 민감도, 편향 방향, 분산 설명력, 선형 상관, 단조 상관.

### English overview

Image Regression evaluates continuous targets such as age, volume, intensity, ADC, or risk scores. The useful question is not a single verdict; it is which failure mode each metric makes visible: error magnitude, outlier sensitivity, bias direction, explained variance, linear association, or monotonic association.

## MAE — 평균 절대오차 / MAE — Mean Absolute Error

<a id="metric-regression-mae"></a>

- **Stable ID:** `metric-regression-mae`
- **Aliases:** mae, MAE, MAE — Mean Absolute Error, MAE — 평균 절대오차
- **Task:** `regression`

### Formula

```math
\mathrm{MAE}=\frac{1}{n}\sum_i |\hat y_i-y_i|
```

### 한국어

MAE는 잔차의 절댓값 평균이라 목표값과 같은 단위로 읽힙니다.

#### 특징

- 전형적인 절대 오차를 직관적으로 보여줍니다.
- MSE나 RMSE보다 큰 잔차 하나에 덜 끌려갑니다.

#### 주의점

- 모델이 과대예측하는지 과소예측하는지는 숨깁니다. 그 방향은 평균 부호 편향이 답합니다.
- 드물지만 임상적으로 중요한 큰 오차는 덜 드러날 수 있습니다. RMSE가 그 부분을 더 키워 보여줍니다.

#### 함께 보는 지표

RMSE와 함께 보면 이상치 민감도를, 평균 부호 편향과 함께 보면 방향을 분리해 읽을 수 있습니다.

### English

MAE is the average absolute residual, so it stays in the same unit as the target.

#### Features

- Directly reads as a typical absolute error.
- Less dominated by a single large residual than MSE or RMSE.

#### Caveats

- It hides whether the model tends to over-predict or under-predict; mean signed bias answers that.
- It can understate rare large residuals that matter clinically; RMSE makes those more visible.

#### Complements

Pairs with RMSE for outlier sensitivity and mean signed bias for direction.

## MSE — 평균 제곱오차 / MSE — Mean Squared Error

<a id="metric-regression-mse"></a>

- **Stable ID:** `metric-regression-mse`
- **Aliases:** mse, MSE, MSE — Mean Squared Error, MSE — 평균 제곱오차
- **Task:** `regression`

### Formula

```math
\mathrm{MSE}=\frac{1}{n}\sum_i (\hat y_i-y_i)^2
```

### 한국어

MSE는 각 잔차를 제곱한 뒤 평균내므로 큰 잔차에 훨씬 큰 무게를 둡니다.

#### 특징

- 매끄러운 최적화 손실로 쓰기 쉽습니다.
- 큰 빗나감을 숫자에서 두드러지게 만듭니다.

#### 주의점

- 단위가 제곱 단위라 MAE나 RMSE보다 바로 해석하기 어렵습니다.

#### 함께 보는 지표

같은 목표 단위로 설명해야 할 때는 RMSE와 함께 읽습니다.

### English

MSE squares each residual before averaging, so large residuals receive much more weight.

#### Features

- Useful as an optimization loss because it is smooth.
- Makes large misses numerically prominent.

#### Caveats

- The unit is squared, so it is less directly interpretable than MAE or RMSE.

#### Complements

Pairs with RMSE when the same target unit is needed for communication.

## RMSE — 평균 제곱근 오차 / RMSE — Root Mean Squared Error

<a id="metric-regression-rmse"></a>

- **Stable ID:** `metric-regression-rmse`
- **Aliases:** rmse, RMSE, RMSE — Root Mean Squared Error, RMSE — 평균 제곱근 오차
- **Task:** `regression`

### Formula

```math
\mathrm{RMSE}=\sqrt{\frac{1}{n}\sum_i (\hat y_i-y_i)^2}
```

### 한국어

RMSE는 MSE에 제곱근을 씌워 목표값 단위로 돌아오면서도 큰 잔차에 대한 민감도를 유지합니다.

#### 특징

- 같은 사례 집합에서는 항상 MAE 이상입니다.
- RMSE와 MAE의 간격이 크면 잔차 꼬리가 두꺼운 신호입니다.

#### 주의점

- 이상치 하나가 대표 숫자를 크게 움직일 수 있으므로 MAE와 잔차 그림을 같이 봅니다.

#### 함께 보는 지표

MAE와 함께 보면 전형적인 오차와 이상치 주도 오차를 분리할 수 있습니다.

### English

RMSE is the square root of MSE, returning to the target unit while keeping extra sensitivity to large residuals.

#### Features

- Always at least MAE on the same cases.
- A large RMSE-MAE gap signals residuals with a heavy tail.

#### Caveats

- A single outlier can drive the headline number; check MAE and a residual plot beside it.

#### Complements

Pairs with MAE to separate typical error from outlier-driven error.

## R² — 결정계수 / R² — coefficient of determination

<a id="metric-regression-r2"></a>

- **Stable ID:** `metric-regression-r2`
- **Aliases:** r2, R2, R² — coefficient of determination, R² — 결정계수
- **Task:** `regression`

### Formula

```math
R^2=1-\frac{\sum_i (y_i-\hat y_i)^2}{\sum_i (y_i-\bar y)^2}
```

### 한국어

R²는 잔차 오차를 목표값 자체의 분산과 비교합니다.

#### 특징

- 예측이 목표값의 변동을 평균 예측에 비해 얼마나 따라가는지 보여줍니다.

#### 주의점

- 임상적으로 의미 있는 편향이 남아도 R²는 크게 남을 수 있습니다. 평균 부호 편향을 함께 읽어야 합니다.

#### 함께 보는 지표

분산 추적은 숫자 스케일의 보정과 다르므로 평균 부호 편향, MAE와 함께 봅니다.

### English

R² compares residual error to the variance of the target values.

#### Features

- Shows how much target variation the predictions track relative to the target mean.

#### Caveats

- It can stay substantial while a clinically meaningful bias remains; read mean signed bias too.

#### Complements

Pairs with mean signed bias and MAE because variance tracking is not calibration of the numeric scale.

## 평균 부호 편향 / Mean signed bias

<a id="metric-regression-bias"></a>

- **Stable ID:** `metric-regression-bias`
- **Aliases:** bias, BIAS, Mean signed bias, 평균 부호 편향
- **Task:** `regression`

### Formula

```math
\mathrm{Bias}=\frac{1}{n}\sum_i (\hat y_i-y_i)
```

### 한국어

평균 부호 편향은 잔차의 부호를 보존해 예측이 평균적으로 높게 또는 낮게 이동했는지 보여줍니다.

#### 특징

- 양수는 과대예측, 음수는 과소예측을 뜻합니다.

#### 주의점

- 서로 다른 방향의 잔차가 상쇄될 수 있으므로 크기는 MAE나 RMSE와 함께 봅니다.

#### 함께 보는 지표

강한 선형 상관이 있어도 값이 이동할 수 있으므로 Pearson r과 함께 봅니다.

### English

Mean signed bias keeps the sign of the residuals, showing whether predictions shift high or low on average.

#### Features

- Positive values indicate over-prediction; negative values indicate under-prediction.

#### Caveats

- Opposite-signed residuals can cancel, so pair it with MAE or RMSE for magnitude.

#### Complements

Pairs with Pearson r because a strong linear association can still be shifted.

## Pearson r / Pearson r

<a id="metric-regression-pearson"></a>

- **Stable ID:** `metric-regression-pearson`
- **Aliases:** pearson, PEARSON, Pearson r
- **Task:** `regression`

### Formula

```math
r=\frac{\mathrm{cov}(y,\hat y)}{\sigma_y\sigma_{\hat y}}
```

### 한국어

Pearson r은 목표값과 예측값 사이의 선형 상관과 방향을 측정합니다.

#### 특징

- 직선 관계에서 순서와 스케일이 함께 움직이는지를 잘 포착합니다.

#### 주의점

- 일정한 이동은 r을 거의 바꾸지 않을 수 있고, 비선형 단조 관계는 순위 일치보다 낮게 보일 수 있습니다.

#### 함께 보는 지표

Spearman ρ와 함께 보면 선형 상관과 단조 상관을 분리할 수 있습니다.

### English

Pearson r measures linear association and direction between target and prediction.

#### Features

- Sensitive to straight-line agreement in ordering and scale.

#### Caveats

- A constant shift can leave r unchanged; nonlinear monotonic patterns can have lower r than their rank agreement suggests.

#### Complements

Pairs with Spearman ρ to separate linear association from monotonic association.

## Spearman ρ / Spearman ρ

<a id="metric-regression-spearman"></a>

- **Stable ID:** `metric-regression-spearman`
- **Aliases:** spearman, SPEARMAN, Spearman ρ
- **Task:** `regression`

### Formula

```math
\rho=\mathrm{corr}(\mathrm{rank}(y),\mathrm{rank}(\hat y))
```

### 한국어

Spearman ρ는 값을 순위로 바꾼 뒤 상관을 계산해 순서가 단조적으로 보존되는지를 봅니다.

#### 특징

- 곡선 관계라도 순서가 보존되면 높게 남을 수 있습니다.

#### 주의점

- 숫자 스케일의 보정은 보지 않습니다. 값 수준의 오차는 MAE, RMSE, 편향으로 확인합니다.

#### 함께 보는 지표

임상적으로 순서가 중요하지만 선형 스케일도 중요할 때 Pearson r과 함께 봅니다.

### English

Spearman ρ computes correlation after converting values to ranks, so it asks whether the ordering is monotonic.

#### Features

- Can stay high for curved relationships that preserve order.

#### Caveats

- It ignores calibration of the numeric scale; use MAE, RMSE, and bias for value-level error.

#### Complements

Pairs with Pearson r when order matters clinically but linear scale also matters.

## 지표 보완 관계 / Metric relationships

### 한국어

회귀 지표는 같은 잔차를 서로 다른 질문으로 읽기 때문에 함께 봐야 합니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 전형적인 오차만 보고 이상치 강조가 약함 | MAE | RMSE |
| 크기는 보지만 방향은 모름 | MAE / RMSE | 평균 부호 편향 |
| 선형 추적은 보지만 숫자 이동은 놓침 | Pearson r | 평균 부호 편향 |
| 선형 상관만 봄 | Pearson r | Spearman ρ |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| 회귀 결과 보고 | 연속형 의료영상 목표값 | MAE + RMSE + R² + 편향 + Pearson r + Spearman ρ | 크기, 큰 잔차, 분산, 이동, 상관을 함께 읽습니다. |

### English

Regression metrics are complementary because they answer different questions about the same residuals.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Typical error without outlier emphasis | MAE | RMSE |
| Magnitude without direction | MAE / RMSE | Mean signed bias |
| Linear tracking without numeric shift | Pearson r | Mean signed bias |
| Linear-only association | Pearson r | Spearman ρ |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Regression report | Continuous medical-image target | MAE + RMSE + R² + bias + Pearson r + Spearman ρ | Magnitude, tail residuals, variance, shift, and association are read together. |

## 임상 시나리오 / Clinical scenarios

### ADC 지도: 이상치 하나가 오차 해석을 바꿈 / ADC map: one outlier changes the error story

<a id="scenario-regression-outlier-rmse-flip"></a>

- **Stable ID:** `scenario-regression-outlier-rmse-flip`
- **Task:** `regression`

#### 한국어

- **Situation:** 모델이 병변 패치의 ADC 값을 추정합니다. 대부분은 가깝지만 한 패치가 움직임 아티팩트로 크게 빗나갑니다.
- **Modality:** 확산 MRI
- **At stake:** MAE는 전형적인 잔차를 요약하고, RMSE는 큰 잔차에 더 큰 무게를 둡니다.
- **Consequence:** 예측 B는 보통의 잔차가 작지만, 큰 오차 하나 때문에 RMSE는 A 쪽을 가리킵니다.

MAE는 전형적인 잔차를 따라 B 쪽으로, RMSE는 큰 오차 하나를 증폭해 A 쪽으로 움직입니다.

**Reference:** Regression metrics from seminar slides 15-16.

#### English

- **Situation:** A model estimates lesion ADC from image patches. Most voxels are close, but one patch is distorted by motion.
- **Modality:** Diffusion MRI
- **At stake:** MAE summarizes the typical residual, while RMSE gives a large residual more weight.
- **Consequence:** Prediction B has smaller usual residuals, yet its one large miss makes RMSE point back to A.

MAE follows the typical residual and leads toward B; RMSE amplifies the single large miss and leads toward A.

**Reference:** Regression metrics from seminar slides 15-16.

### 골연령: 상관이 일정한 이동을 가림 / Bone age: correlation hides a constant shift

<a id="scenario-regression-constant-bias-correlation-flip"></a>

- **Stable ID:** `scenario-regression-constant-bias-correlation-flip`
- **Task:** `regression`

#### 한국어

- **Situation:** 골연령 모델이 환자 순서는 보존하지만 모든 나이를 약 3개월 높게 예측합니다.
- **Modality:** 손 X-ray
- **At stake:** 상관은 값들이 함께 움직이는지를 보고, 평균 부호 편향은 추정치가 한쪽으로 이동했는지를 봅니다.
- **Consequence:** A는 Pearson r을 1에 가깝게 유지하지만 양의 편향이 뚜렷합니다. B는 순위가 조금 흔들리는 대신 편향을 줄입니다.

Pearson r은 직선 관계인 A를 따르고, 평균 부호 편향과 오차 크기는 B를 가리킵니다.

**Reference:** Regression metrics from seminar slides 15-16.

#### English

- **Situation:** A bone-age model preserves patient ordering but predicts every age about three months high.
- **Modality:** Hand radiograph
- **At stake:** Correlation asks whether cases move together; mean signed bias asks whether estimates are shifted.
- **Consequence:** A can keep Pearson r near 1 while carrying a visible positive bias. B lowers bias with slightly noisier ordering.

Pearson r follows A because the line is straight; mean signed bias and error magnitude point to B.

**Reference:** Regression metrics from seminar slides 15-16.

### 위험 점수: 단조적이지만 비선형 / Risk score: monotonic but nonlinear

<a id="scenario-regression-monotonic-nonlinear-spearman"></a>

- **Stable ID:** `scenario-regression-monotonic-nonlinear-spearman`
- **Task:** `regression`

#### 한국어

- **Situation:** 연속 위험 점수 예측에서 고위험 환자 구간의 숫자 스케일이 위로 휘어집니다.
- **Modality:** CT 기반 위험 점수
- **At stake:** Pearson r은 선형 상관을, Spearman ρ는 순위가 보존되는 단조 관계를 봅니다.
- **Consequence:** A는 모든 순위를 보존하지만 숫자 스케일이 휘어집니다. B는 더 선형적이지만 가까운 두 사례의 순위를 바꿉니다.

Spearman ρ는 순위를 보존한 A를 따르고, Pearson r과 오차 크기는 숫자 스케일이 중요할 때 B로 움직일 수 있습니다.

**Reference:** Regression metrics from seminar slides 15-16.

#### English

- **Situation:** A model predicts a continuous risk score whose scale bends upward for high-risk patients.
- **Modality:** CT-derived risk score
- **At stake:** Pearson r reads linear association; Spearman ρ reads rank-preserving monotonic association.
- **Consequence:** A preserves every rank but bends the numeric scale. B is more linear but swaps two neighboring cases.

Spearman ρ follows A because ranks are preserved; Pearson r and error magnitude can move toward B when numeric scale matters.

**Reference:** Regression metrics from seminar slides 15-16.

### 박출률: 큰 R²와 이동된 스케일 / Ejection fraction: substantial R² with a shifted scale

<a id="scenario-regression-r2-with-clinical-bias"></a>

- **Stable ID:** `scenario-regression-r2-with-clinical-bias`
- **Task:** `regression`

#### 한국어

- **Situation:** 심장 모델이 전체 환자군의 박출률 분산은 따라가지만 측정값을 체계적으로 높게 예측합니다.
- **Modality:** 심장 MRI
- **At stake:** 환자 간 분산이 크면 R²는 크게 남을 수 있습니다. 임상 임계값 주변에서는 편향도 따로 봐야 합니다.
- **Consequence:** A는 분산을 많이 설명하지만, B는 평균 부호 오차를 0에 더 가깝게 둡니다.

R²와 상관이 분산 추적을 보여도, 평균 부호 편향은 임상적으로 의미 있는 이동을 드러냅니다.

**Reference:** Regression metrics from seminar slides 15-16.

#### English

- **Situation:** A cardiac model tracks ejection fraction across the population but systematically overestimates the measurement.
- **Modality:** Cardiac MRI
- **At stake:** R² can stay substantial when between-patient variance is large; bias still matters near clinical thresholds.
- **Consequence:** A explains much of the spread, while B keeps the average signed error closer to zero.

R² and correlation can remain substantial while mean signed bias exposes a clinically meaningful shift.

**Reference:** Regression metrics from seminar slides 15-16.

# 영상 분할 / Image Segmentation

<a id="topic-segmentation"></a>

**Stable ID:** `topic-segmentation`

### 한국어 개요

의미론적 분할(semantic segmentation)은 어떤 픽셀 또는 복셀이 대상 클래스 — 간, 신장, 종양, 혈관, 뇌 조직 — 에 속하는지를 묻습니다. 그래서 평가할 때는 예측 마스크가 정답과 얼마나 겹치는지, 경계가 얼마나 정확한지, 작은 구조를 놓치지는 않는지, 모델이 배경까지 과다 분할하지는 않는지를 봅니다. Metrics Reloaded를 따라, 아래 지표들은 겹침 기반, 경계·표면 기반, 부피 기반, 병변 단위 계열로 묶었습니다. 숫자 하나로는 충분하지 않습니다. 계열마다 놓치는 실패 양상이 다르기 때문에, 의료 벤치마크는 겹침 지표를 경계·표면·부피·병변 단위 지표와 짝지어 보고합니다.

### English overview

Semantic segmentation asks which pixels or voxels belong to the target class — liver, kidney, tumor, vessel, or brain tissue. Evaluation focuses on how much the predicted mask overlaps the ground truth, how accurate the boundary is, whether small structures are missed, and whether the model over-segments into background. Following Metrics Reloaded, the metrics below group into overlap-based, boundary- and surface-based, volume-based, and lesion-wise families. No single number is enough: medical benchmarks pair an overlap metric with a boundary, surface, volume, or lesion-wise metric because each family is blind to a different failure mode.

## Dice 계수 (DSC) / Dice coefficient (DSC)

<a id="metric-segmentation-dice"></a>

- **Stable ID:** `metric-segmentation-dice`
- **Aliases:** dice, DICE, Dice coefficient (DSC), Dice 계수 (DSC), DSC
- **Task:** `segmentation`

### Formula

```math
\mathrm{Dice} = \frac{2\,TP}{2\,TP + FP + FN}
```

### 한국어

Dice는 예측 마스크가 정답(ground-truth) 마스크와 얼마나 겹치는지를 재는 값입니다. 의료 영상 분할에서 가장 널리 쓰이는 겹침(overlap) 지표입니다.

#### 특징

- 의료 영상 분할에서 가장 널리 쓰입니다.
- 값의 의미를 직관적으로 이해할 수 있습니다.
- 이진(binary) 분할과 다중 클래스 분할에 모두 쓸 수 있습니다.
- 보통 클래스별 Dice나 평균 Dice로 보고합니다.

#### 주의점

- Dice는 영역 겹침을 요약할 뿐, 경계 오차를 직접 재지는 않습니다.
- 아주 작은 구조에서는 불안정합니다. 몇 픽셀(voxel)만 어긋나도 값이 크게 흔들립니다.
- 큰 구조에서는 경계 일부가 부정확해도 Dice가 높게 나오곤 합니다.

#### 함께 보는 지표

HD95/NSD와 함께 보고하세요. Dice는 겹침만 요약할 뿐 경계 오차는 보지 못합니다.

### English

Dice measures how much the predicted mask overlaps with the ground-truth mask. It is the most common overlap metric in medical image segmentation.

#### Features

- Widely used in medical image segmentation.
- Easy to interpret.
- Applicable to binary and multi-class segmentation.
- Often reported as class-wise Dice or mean Dice.

#### Caveats

- Dice summarizes region overlap; it does not directly measure boundary error.
- Dice can be unstable for very small structures: a few voxel errors swing it sharply.
- A large structure can have high Dice even when part of the boundary is inaccurate.

#### Complements

Report with HD95/NSD: Dice summarizes overlap but is blind to boundary error.

## IoU / Jaccard 지수 / IoU / Jaccard index

<a id="metric-segmentation-iou"></a>

- **Stable ID:** `metric-segmentation-iou`
- **Aliases:** iou, IOU, IoU / Jaccard index, IoU / Jaccard 지수
- **Task:** `segmentation`

### Formula

```math
\mathrm{IoU} = \frac{TP}{TP + FP + FN}
```

### 한국어

IoU는 예측과 정답의 교집합을 두 영역의 합집합으로 나눈 값입니다. 일반 컴퓨터 비전과 객체 검출에서 흔히 쓰이고, 검출에서는 박스 겹침을 정의합니다.

#### 특징

- 일반 컴퓨터 비전과 검출에서 박스 겹침을 정의할 때 흔히 씁니다.
- Dice와 비슷하지만, 같은 예측이라도 값이 늘 더 낮게 나옵니다.
- Dice = 2·IoU / (1 + IoU) 관계로 Dice와 연결되어, 단일 사례에서는 두 지표가 예측의 순위를 동일하게 매깁니다. 다만 데이터셋 전체의 Dice 평균과 IoU 평균은 두 모델의 순위를 다르게 매길 수 있습니다.

#### 주의점

- 같은 마스크에 대해 IoU는 항상 Dice 이하이므로, IoU 값을 Dice 값과 직접 비교해서는 안 됩니다.
- Dice와 마찬가지로 IoU도 영역 겹침 지표라서, 오차가 경계의 어디에 있는지는 보지 못합니다.

#### 함께 보는 지표

단일 사례에서는 Dice와 순위가 동일합니다. 경계 오차를 보려면 경계 지표(HD95/NSD/ASSD)와 짝지으세요.

### English

IoU measures the intersection between prediction and ground truth divided by their union. It is common in general computer vision and in object detection, where it defines box overlap.

#### Features

- Common in general computer vision and detection to define box overlap.
- Similar to Dice, but numerically lower for the same prediction.
- Related to Dice by Dice = 2·IoU / (1 + IoU), so the two rank predictions identically for a single case; dataset means of Dice and IoU can rank two models differently.

#### Caveats

- Because IoU is always ≤ Dice for the same mask, never compare an IoU against a Dice directly.
- Like Dice, IoU is a region-overlap metric and ignores where on the boundary the error sits.

#### Complements

Equivalent ranking to Dice for a single case; pair with a boundary metric (HD95/NSD/ASSD) to see boundary error.

## 민감도(Sensitivity) / 재현율(Recall) / Sensitivity / Recall

<a id="metric-segmentation-sensitivity"></a>

- **Stable ID:** `metric-segmentation-sensitivity`
- **Aliases:** sensitivity, SENSITIVITY, Sensitivity / Recall, 민감도(Sensitivity) / 재현율(Recall), Sensitivity, Recall
- **Task:** `segmentation`

### Formula

```math
\mathrm{Sensitivity} = \mathrm{Recall} = \frac{TP}{TP + FN}
```

### 한국어

민감도는 실제 대상 영역 가운데 얼마나 검출했는지를 봅니다. 모델이 놓친 픽셀, 즉 위음성(false negative)에 초점을 둡니다.

#### 특징

- 구조물을 놓치는 비용이 클 때 유용합니다.
- 작은 병변, 혈관, 선별(screening) 분할 과제에서 특히 중요합니다.
- 민감도가 높으면 위음성이 적다는 뜻입니다.

#### 주의점

- 민감도만 봐서는 위양성(false positive)의 부담을 알 수 없습니다.
- 과다 분할만으로도 민감도는 부풀려지므로, 정밀도와 함께 읽어야 합니다.

#### 함께 보는 지표

정밀도(Precision)와 함께 보고하세요. 높은 민감도는 과다 분할(많은 위양성)을 가릴 수 있습니다.

### English

Sensitivity measures how much of the actual target region was detected. It focuses on false negatives — the voxels the model missed.

#### Features

- Useful when missing a structure is costly.
- Important for small lesions, vessels, and screening-related segmentation tasks.
- High sensitivity means fewer false negatives.

#### Caveats

- Sensitivity alone does not show the false-positive burden.
- A model can inflate sensitivity simply by over-segmenting, so read it with precision.

#### Complements

Report with Precision: high sensitivity can hide over-segmentation (many FPs).

## 정밀도(Precision) / 양성예측도(PPV) / Precision / PPV

<a id="metric-segmentation-precision"></a>

- **Stable ID:** `metric-segmentation-precision`
- **Aliases:** precision, PRECISION, Precision / PPV, 정밀도(Precision) / 양성예측도(PPV), Precision, PPV
- **Task:** `segmentation`

### Formula

```math
\mathrm{Precision} = \mathrm{PPV} = \frac{TP}{TP + FP}
```

### 한국어

정밀도는 예측한 양성 영역 가운데 실제로 맞은 비율을 봅니다. 위양성(false positive), 즉 배경으로의 과다 분할에 초점을 둡니다.

#### 특징

- 과다 분할을 점검할 때 유용합니다.
- 정밀도가 낮으면 위양성 픽셀이나 영역이 많다는 뜻입니다.
- 정밀도가 높으면 위양성이 적다는 뜻입니다.

#### 주의점

- 보수적인 모델은 정밀도는 높아도 민감도가 낮을 수 있습니다.
- 정밀도와 민감도는 따로 보지 말고 함께 해석합니다.

#### 함께 보는 지표

민감도/재현율(Sensitivity/Recall)과 함께 보고하세요. 높은 정밀도는 대상을 많이 놓치는 보수적 모델을 가릴 수 있습니다.

### English

Precision measures how much of the predicted positive region is actually correct. It focuses on false positives — over-segmentation into background.

#### Features

- Useful for checking over-segmentation.
- Low precision means many false-positive voxels or regions.
- High precision means fewer false positives.

#### Caveats

- A conservative model may have high precision but low sensitivity.
- Precision and sensitivity are interpreted together, not in isolation.

#### Complements

Report with Sensitivity/Recall: high precision can hide a conservative model that misses much of the target.

## Hausdorff 거리 (HD) / Hausdorff distance (HD)

<a id="metric-segmentation-hd"></a>

- **Stable ID:** `metric-segmentation-hd`
- **Aliases:** hd, HD, Hausdorff distance (HD), Hausdorff 거리 (HD)
- **Task:** `segmentation`

### Formula

```math
HD(A,B) = \max\left\{ \sup_{a \in A} d(a,B),\; \sup_{b \in B} d(b,A) \right\}
```

### 한국어

Hausdorff 거리는 한 경계에서 다른 경계까지의 가장 큰 거리입니다. 예측과 정답 표면 사이의 최악(worst-case) 경계 불일치를 잡아냅니다.

#### 특징

- 최악의 경계 불일치를 잡아냅니다.
- 큰 국소 경계 오차 하나가 임상적으로 중요할 때 유용합니다.

#### 주의점

- 이상치(outlier)에 매우 민감합니다.
- 멀리 떨어진 위양성 영역 하나만으로도 HD가 크게 치솟을 수 있습니다.

#### 함께 보는 지표

Dice와 함께 보고하세요. 경계 거리는 영역이 얼마나 겹치는지는 무시합니다.

### English

The Hausdorff distance is the largest distance from one boundary to the other. It captures the worst-case boundary mismatch between the prediction and ground-truth surfaces.

#### Features

- Captures worst-case boundary mismatch.
- Useful when a single large local boundary error matters clinically.

#### Caveats

- Very sensitive to outliers.
- A single isolated false-positive region can make HD enormous.

#### Complements

Report with Dice: boundary distance ignores how much region overlaps.

## HD95 (95퍼센타일 Hausdorff) / HD95 (95th-percentile Hausdorff)

<a id="metric-segmentation-hd95"></a>

- **Stable ID:** `metric-segmentation-hd95`
- **Aliases:** hd95, HD95, HD95 (95th-percentile Hausdorff), HD95 (95퍼센타일 Hausdorff), 95th-percentile Hausdorff, 95퍼센타일 Hausdorff
- **Task:** `segmentation`

### Formula

```math
HD_{95} = P_{95}\big(\{d(a,B)\} \cup \{d(b,A)\}\big)
```

### 한국어

HD95는 최댓값 대신 경계 거리들의 95퍼센타일을 사용하므로, 튀어나온 한 점이 더 이상 점수를 지배하지 않습니다.

#### 특징

- 표준 HD보다 강건(robust)합니다.
- 의료 분할 논문에서 Dice와 함께 자주 보고됩니다.
- 극단적 이상치의 영향은 줄이면서도 경계 오차는 그대로 잡아냅니다.

#### 주의점

- 3D CT나 MRI에서는 거리를 복셀(voxel) 수가 아니라 물리 단위(mm)로 계산해야 합니다.
- 여기서는 단일 2D 슬라이스에서 1 px = 1 mm로 두지만, 실제 임상에서는 mm 단위로 측정되는 3D 표면입니다.
- 정답 경계에서 멀리 떨어진 위양성 덩어리가 생기면 여전히 급격히 커집니다.

#### 함께 보는 지표

Dice와 함께 보고하세요. 경계 거리는 영역이 얼마나 겹치는지는 무시합니다.

### English

HD95 uses the 95th percentile of boundary distances instead of the maximum, so a single stray point no longer dominates the score.

#### Features

- More robust than standard HD.
- Commonly reported together with Dice in medical segmentation papers.
- Reduces the effect of extreme outliers while still flagging boundary error.

#### Caveats

- For 3D CT or MRI, distances must be computed in physical units (mm), not voxel counts.
- Here 1 px = 1 mm on a single 2D slice; in clinical practice these are 3D surfaces measured in mm.
- Still rises sharply when a stray false-positive blob lands far from the true boundary.

#### Complements

Report with Dice: boundary distance ignores how much region overlaps.

## ASD / ASSD (평균 표면 거리) / ASD / ASSD (average surface distance)

<a id="metric-segmentation-assd"></a>

- **Stable ID:** `metric-segmentation-assd`
- **Aliases:** assd, ASSD, ASD / ASSD (average surface distance), ASD / ASSD (평균 표면 거리), average surface distance, 평균 표면 거리
- **Task:** `segmentation`

### 한국어

평균 표면 거리(Average Surface Distance)는 한 표면에서 다른 표면까지의 평균 거리입니다. 평균 대칭 표면 거리(ASSD)는 예측→정답과 정답→예측 양방향을 평균하여 하나의 양방향 경계 오차로 나타냅니다.

#### 특징

- 최악의 한 점이 아니라 경계 불일치의 평균을 봅니다.
- HD보다 극단적인 점 하나에 덜 좌우됩니다.
- ASSD는 예측→정답과 정답→예측 거리를 모두 따집니다.

#### 주의점

- 평균을 내기 때문에 국소적으로 큰 오차가 희석될 수 있습니다.
- 단 하나의 최악 지점보다 전반적인 경계 일치가 더 중요할 때 유용합니다.

#### 함께 보는 지표

HD/HD95(경계 오차 꼬리)와 Dice(영역 겹침)와 짝지으세요. ASSD는 평균이라 국소적으로 큰 오차 하나를 희석합니다 — HD는 최악의 한 점을, HD95는 이상치에 강건한 95퍼센타일 준-최악값을 잡습니다.

### English

Average Surface Distance is the mean distance from one surface to the other. Average Symmetric Surface Distance averages both directions — prediction-to-GT and GT-to-prediction — for a single bidirectional boundary error.

#### Features

- Captures average boundary mismatch rather than the worst point.
- Less dominated by a single extreme point than HD.
- ASSD considers both prediction-to-GT and GT-to-prediction distances.

#### Caveats

- A local large error can be diluted by averaging.
- Useful when overall boundary agreement matters more than a single worst point.

#### Complements

Pairs with HD/HD95 (boundary-error tail) and Dice (region overlap): ASSD averages, so it dilutes a single large local error — HD captures the worst-case point, HD95 the robust near-worst-case (95th percentile).

## 표면 Dice / 정규화 표면 Dice (NSD) / Surface Dice / Normalized Surface Dice (NSD)

<a id="metric-segmentation-nsd"></a>

- **Stable ID:** `metric-segmentation-nsd`
- **Aliases:** nsd, NSD, Surface Dice / Normalized Surface Dice (NSD), 표면 Dice / 정규화 표면 Dice (NSD)
- **Task:** `segmentation`

### Formula

```math
\mathrm{NSD} = \frac{\lvert\{a : d(a,B) \le \tau\}\rvert + \lvert\{b : d(b,A) \le \tau\}\rvert}{\lvert A \rvert + \lvert B \rvert}
```

### 한국어

표면 Dice는 두 표면의 점 가운데, 상대 표면으로부터 미리 정한 허용 거리 τ 이내에 있는 점의 비율을 측정합니다 — 예측→정답과 정답→예측을 함께 보는 대칭적 비율입니다(공식과 동일). 허용 오차가 2mm라면, 상대 표면에서 2mm 이내에 있는 경계 점은 허용됩니다. (여기서는 단일 2D 슬라이스에서 1 px = 1 mm로 두지만, 실제 임상에서는 mm 단위로 측정되는 3D 표면입니다.)

#### 특징

- 과제별로 허용 오차를 정할 수 있습니다.
- 작은 경계 편차가 임상적으로 허용되는 상황에서 유용합니다.
- 원시 HD나 ASSD보다 해석하기 쉬울 때가 많습니다.
- 여러 의료 벤치마크(Medical Segmentation Decathlon, KiTS23)에서 씁니다.

#### 주의점

- 허용 오차 값을 신중하게 골라야 합니다.
- 허용 오차는 장기, 병변 종류, 영상 양식(modality), 임상 용도에 따라 달라집니다.

#### 함께 보는 지표

Dice와 함께 보고하세요. 허용 오차 τ는 임상적으로 선택해야 허용 가능한 경계 편차가 부당하게 패널티를 받지 않습니다.

### English

Surface Dice measures the proportion of both surfaces' points that lie within a predefined tolerance distance τ of the other surface — a symmetric fraction over prediction-to-GT and GT-to-prediction together (matching the formula). With a 2mm tolerance, boundary points within 2mm of the other surface are acceptable. (Here 1 px = 1 mm on a single 2D slice; in clinical practice these are 3D surfaces measured in mm.)

#### Features

- Allows a task-specific tolerance.
- Useful when small boundary deviations are clinically acceptable.
- Often easier to interpret than raw HD or ASSD.
- Used in several medical benchmarks (Medical Segmentation Decathlon, KiTS23).

#### Caveats

- The tolerance value must be chosen carefully.
- The tolerance may differ by organ, lesion type, imaging modality, or clinical use.

#### Complements

Report with Dice; the tolerance τ must be clinically chosen so acceptable boundary deviations are not penalized.

## 부피 차이 (Volume difference) / Volume difference

<a id="metric-segmentation-volume"></a>

- **Stable ID:** `metric-segmentation-volume`
- **Aliases:** volume, VOLUME, Volume difference, 부피 차이 (Volume difference)
- **Task:** `segmentation`

### Formula

```math
\mathrm{RVD} = \frac{V_{pred} - V_{gt}}{V_{gt}}
```

### 한국어

부피 차이는 예측한 대상 부피를 정답 부피와 비교합니다. 부호 있는 상대 차이로 보고하거나, 부피 유사도(volumetric similarity) 점수 1 − |Vp − Vg| / (Vp + Vg)로 보고합니다. 부피 차이 / 부피 유사도 지표는 MRBrainS 같은 뇌 조직 벤치마크에서 쓰입니다(MRBrainS는 부피 유사도를 채점합니다).

#### 특징

- 모델이 부피를 과소 추정하는지 과대 추정하는지를 직접 봅니다.
- 부호 있는 상대 부피 차이는 오차의 방향을 알려 줍니다.
- 조직 부피가 임상적으로 중요할 때 부피 차이 / 부피 유사도 지표를 Dice, HD95와 함께 보고합니다.

#### 주의점

- 부피 일치가 공간적 일치를 의미하지는 않습니다. 위치가 어긋난 마스크도 부피는 맞으면서 공간적으로는 빗나갈 수 있습니다.
- 상대 부피 차이는 정답 부피가 0일 때 정의되지 않습니다.

#### 함께 보는 지표

Dice/HD95와 함께 보고하세요. 부피가 같아도 위치가 어긋난 마스크는 부피만 맞고 공간적으로는 빗나갈 수 있습니다.

### English

Volume difference compares the predicted target volume against the ground-truth volume — reported as a signed relative difference, or as a volumetric-similarity score 1 − |Vp − Vg| / (Vp + Vg). A volume-difference / volumetric-similarity metric is used in brain-tissue benchmarks such as MRBrainS (which scores volumetric similarity).

#### Features

- Direct measure of whether the model under- or over-estimates volume.
- Signed relative volume difference shows the direction of the error.
- A volume-difference / volumetric-similarity metric is reported alongside Dice and HD95 when tissue volume is clinically relevant.

#### Caveats

- Volume agreement does not imply spatial agreement: a shifted mask can match in volume yet miss spatially.
- Relative volume difference is undefined when the ground-truth volume is zero.

#### Complements

Report with Dice/HD95: equal volume can still be mislocalized — a shifted mask matches in volume yet misses spatially.

## 병변 단위(Lesion-wise) Dice & HD95 / Lesion-wise Dice & HD95

<a id="metric-segmentation-lesionwise"></a>

- **Stable ID:** `metric-segmentation-lesionwise`
- **Aliases:** lesionwise, LESIONWISE, Lesion-wise Dice & HD95, 병변 단위(Lesion-wise) Dice & HD95, Lesion-wise
- **Task:** `segmentation`

### 한국어

픽셀 단위 Dice는 큰 병변에 좌우될 수 있습니다. 병변 단위 지표는 정답과 예측을 연결 성분(connected component)으로 나누고 일대일로 매칭한 뒤, 병변별로 Dice와 HD95를 평가합니다. 그러면 픽셀 평균이 가려버리는 놓친 작은 병변과 위양성 병변이 드러납니다. 특히 병변 단위 Dice와 HD95는 놓친(FN) 병변과 엉뚱한(FP) 병변에 패널티를 줍니다. 매칭되지 않은 병변은 각각 Dice 0과 최악(worst-case) 거리로 계산되어 병변별 평균을 끌어내립니다. 이것이 BraTS / BraTS-METS의 평가 관점입니다.

#### 특징

- 분할을 개별 병변 단위로 평가합니다.
- 병변 단위 민감도/정밀도와 함께 TP/FP/FN 병변 개수까지 알려 줍니다.
- 놓친(FN) 병변과 엉뚱한(FP) 병변은 Dice 0 / 최악 거리로 패널티를 받습니다(BraTS-METS 방식).

#### 주의점

- 픽셀 Dice가 높아도 완전히 놓친 작은 병변(낮은 병변 단위 민감도)을 가릴 수 있습니다.
- 매칭 결과는 선택한 기준(IoU 대 무게중심)과 임계값에 따라 달라집니다.

#### 함께 보는 지표

복셀 단위 Dice와 함께 보고하세요. 복셀 평균은 큰 구조가 놓친 작은 병변을 가리게 만듭니다.

### English

Voxel-wise Dice can be dominated by large lesions. Lesion-wise metrics split GT and prediction into connected components, match them one-to-one, and evaluate Dice and HD95 per lesion — surfacing missed small lesions and false-positive lesions that voxel averages hide. Crucially, lesion-wise Dice and HD95 include a penalty for missed (FN) and spurious (FP) lesions: each unmatched lesion is counted as Dice 0 and a worst-case distance, so they drag the per-lesion average down. This is the BraTS / BraTS-METS evaluation perspective.

#### Features

- Evaluates segmentation at the individual-lesion level.
- Adds lesion-level sensitivity and precision plus TP/FP/FN lesion counts.
- Missed (FN) and spurious (FP) lesions are penalized as Dice 0 / worst-case distance (BraTS-METS semantics).

#### Caveats

- A high voxel Dice can hide a completely missed small lesion (low lesion sensitivity).
- Matching depends on the criterion (IoU vs centroid) and threshold chosen.

#### Complements

Report with voxel Dice: voxel averages let large structures hide missed small lesions.

## clDice / 중심선 Dice / clDice / centerline Dice

<a id="metric-segmentation-cldice"></a>

- **Stable ID:** `metric-segmentation-cldice`
- **Aliases:** cldice, CLDICE, clDice / centerline Dice, clDice / 중심선 Dice
- **Task:** `segmentation`

### Formula

```math
\mathrm{clDice} = \frac{2\,T_{prec}\,T_{sens}}{T_{prec} + T_{sens}}
```

### 한국어

clDice는 혈관이나 기도처럼 관 모양(tubular) 구조를 위한 지표로, 위상과 연결성까지 함께 보는 겹침 지표입니다. 위상 정밀도(예측 중심선이 정답 마스크 안에 있는 정도)와 위상 민감도(정답 중심선이 예측 마스크 안에 있는 정도)를 조화 평균하므로, 어떤 혈관은 Dice가 높더라도 중심선이 끊겨 있으면 점수가 낮게 나올 수 있습니다.

#### 특징

- 연결성에 민감합니다. 단순한 픽셀 겹침이 아니라 끊기지 않은 중심선에 점수를 줍니다.
- 혈관, 기도, 신경처럼 관 모양·나무 모양 구조를 겨냥해 설계되었습니다.
- 위상을 함께 보는 보완 지표라서 Dice와 자연스럽게 짝을 이룹니다.

#### 주의점

- 중심선 추출(골격화, skeletonization)은 마스크의 작은 변화에 민감할 수 있습니다.
- 연결성을 겨냥한 지표이므로, 영역 겹침이나 경계 지표를 대체하지는 못합니다.
- 덩어리 모양(관 모양이 아닌) 구조에서는 의미가 덜합니다.

#### 함께 보는 지표

Dice와 짝지으세요. Dice는 연결이 끊겨도 알아채지 못합니다.

### English

clDice is a topology- and connectivity-aware overlap measure for tubular structures such as vessels and airways. It harmonizes topology precision (predicted centerline inside the GT mask) and topology sensitivity (GT centerline inside the predicted mask), so a vessel can have high Dice yet lose topology agreement when its centerline is broken.

#### Features

- Sensitive to connectivity: rewards an unbroken centerline, not just voxel overlap.
- Designed for tubular, tree-like structures (vessels, airways, neurons).
- Pairs naturally with Dice as a topology-aware complement.

#### Caveats

- Centerline extraction (skeletonization) can be sensitive to small mask changes.
- It targets connectivity, so it is not a substitute for region-overlap or boundary metrics.
- Less meaningful for blob-like (non-tubular) structures.

#### Complements

Pairs with Dice: Dice is blind to broken connectivity.

## 지표 보완 관계 / Metric relationships

### 한국어

Metrics Reloaded의 핵심 주장은 지표 하나로는 충분하지 않다는 것입니다. 어떤 지표든 놓치는 실패 양상이 있으므로, 서로의 사각지대를 메워 주는 지표를 짝지어 보고해야 합니다. 겹침 지표는 경계·표면·부피·병변 단위 지표와 함께 보고하세요.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 경계 오차 — 겹침이 높아도 경계가 부정확할 수 있습니다. | Dice / IoU | HD95 / NSD / ASSD |
| 최악의 이상치 — 멀리 떨어진 단 하나의 영역이 평균으로 희석됩니다. | ASSD / Dice | HD / HD95 |
| 놓친 작은 병변 — 복셀 평균은 큰 구조가 지배하게 만듭니다. | 복셀 Dice | 병변 단위 민감도 |
| 과다 분할 / 위양성 — 재현율은 위양성 부담을 무시합니다. | 민감도(Sensitivity) | 정밀도(Precision) |
| 부피 오차 — 모양이 다르면 겹침이 같아도 부피가 다를 수 있습니다. | Dice (모양이 다를 때) | 부피 차이 |
| 위상(topology) 단절 — 끊기거나 분리된 구조도 겹침은 좋을 수 있습니다. | Dice | clDice / centerline Dice |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Medical Segmentation Decathlon | 다중 장기·다중 과제 분할 | Dice + NSD | 영역 겹침 + 표면 일치 |
| KiTS23 | 신장·종양·낭종 분할 | Dice + Surface Dice | 영역 겹침 + 표면 품질 |
| MRBrainS | 뇌 조직 분할 | Dice + HD95 + 부피 | 겹침 + 경계 + 부피 일치 |
| BraTS 2023 | 뇌종양 분할 | 병변 단위 Dice + 병변 단위 HD95 | 병변 단위 겹침 + 병변 단위 경계 |
| BraTS-METS | 뇌 전이 분할 | 병변 단위 Dice + 병변 단위 HD95 + 위양성/위음성 패널티 | 명시적 FP/FN 패널티가 있는 다중 병변 평가 |

### English

The Metrics Reloaded thesis is that no single metric suffices: every metric is blind to some failure mode, so report pairs that cover each other's blind spots — an overlap metric alongside a boundary, surface, volume, or lesion-wise metric.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Boundary error — high overlap can still hide an inaccurate boundary. | Dice / IoU | HD95 / NSD / ASSD |
| Worst-case outlier — a single stray region is averaged away. | ASSD / Dice | HD / HD95 |
| Missed small lesion — voxel averages let large structures dominate. | Voxel Dice | Lesion-wise sensitivity |
| Over-segmentation / false positives — recall ignores the FP burden. | Sensitivity | Precision |
| Volume error — equal overlap need not mean equal volume when shapes differ. | Dice (when shapes differ) | Volume difference |
| Topology break — a broken or disconnected structure can still overlap well. | Dice | clDice / centerline Dice |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Medical Segmentation Decathlon | Multi-organ, multi-task segmentation | Dice + NSD | Region overlap + surface agreement |
| KiTS23 | Kidney, tumor, and cyst segmentation | Dice + Surface Dice | Region overlap + surface quality |
| MRBrainS | Brain tissue segmentation | Dice + HD95 + volume | Overlap + boundary + volume agreement |
| BraTS 2023 | Brain tumor segmentation | Lesion-wise Dice + lesion-wise HD95 | Lesion-level overlap + lesion-level boundary |
| BraTS-METS | Brain metastasis segmentation | Lesion-wise Dice + lesion-wise HD95 + FP/FN penalty | Multiple-lesion evaluation with explicit FP/FN penalty |

## 임상 시나리오 / Clinical scenarios

### 선별 MRI에서 놓친 작은 뇌 전이 / Missed small brain metastasis on screening MRI

<a id="scenario-segmentation-missed-met"></a>

- **Stable ID:** `scenario-segmentation-missed-met`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 전뇌(whole-brain) 선별 MRI에 지배적인 전이 병변 하나와 아주 작은 두 번째 병변이 보입니다. 모델은 큰 병변은 훌륭하게 분할하지만 작은 병변은 통째로 놓칩니다.
- **Modality:** 조영증강 뇌 MRI
- **At stake:** 치료하지 않은 전이는 다음 검사 전에 커지거나 출혈하거나 추가로 파종될 수 있습니다.
- **Consequence:** 복셀 Dice는 훌륭해 보이고 리포트도 검토를 통과하지만, 정작 치료할 수 있는 병변이 끝내 표시되지 않았습니다.

큰 병변이 복셀 수를 좌우하다 보니 복셀 Dice는 0.85 이상으로 유지됩니다. 그러나 두 병변 중 하나만 찾았기 때문에 병변 단위 민감도는 0.5에 그칩니다. 병변 단위 지표는 복셀 Dice가 가려 버린, 놓친 전이를 드러냅니다.

**Reference:** BraTS-METS 2023 (lesion-wise Dice + lesion-wise HD95 + FP/FN penalty).

#### English

- **Situation:** A whole-brain screening MRI carries one dominant metastasis and a tiny second lesion. The model segments the large lesion closely but completely misses the small one.
- **Modality:** Contrast-enhanced brain MRI
- **At stake:** An untreated metastasis can grow, bleed, or seed further disease before the next scan.
- **Consequence:** Voxel Dice stays high and the report passes review, yet a treatable lesion was never flagged.

Voxel Dice stays above 0.85 because the big lesion dominates the voxel count, yet lesion sensitivity is only 0.5 — one of two lesions found. Lesion-wise metrics expose the missed metastasis that voxel Dice hides.

**Reference:** BraTS-METS 2023 (lesion-wise Dice + lesion-wise HD95 + FP/FN penalty).

### 동떨어진 위양성 덩어리가 HD95를 망가뜨린다 / Stray false-positive blob wrecks HD95

<a id="scenario-segmentation-stray-fp"></a>

- **Stable ID:** `scenario-segmentation-stray-fp`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 모델이 간 병변은 거의 완벽하게 분할하지만, 시야 안에서 멀찍이 떨어진 곳에 작고 엉뚱한 덩어리 하나를 함께 그려 냅니다.
- **Modality:** 조영증강 복부 CT
- **At stake:** 경계 지표는 실제 병변의 절제연(margin) 정확도를 보증하는 역할을 맡아야 합니다.
- **Consequence:** Dice는 거의 꿈쩍하지 않아 겹침만 보는 리포트에서는 깨끗해 보입니다. 반면 HD95는 멀리 떨어진 덩어리까지의 거리만큼 치솟아, 믿을 수 없는 마스크라는 신호를 줍니다.

동떨어진 덩어리는 픽셀을 고작 몇 개 더할 뿐이라 Dice는 0.8 이상으로 유지됩니다. 그러나 최악의 경계 거리가 이제 멀리 떨어진 덩어리까지 늘어나면서 HD95는 20mm를 넘어 치솟습니다. Dice는 늘 경계 지표와 함께 봐야 합니다.

**Reference:** Taha & Hanbury 2015; HD is very sensitive to outliers.

#### English

- **Situation:** The model segments a liver lesion almost perfectly but also fires a small spurious blob far away in the field of view.
- **Modality:** Contrast-enhanced abdominal CT
- **At stake:** A boundary metric is supposed to certify margin accuracy for the real lesion.
- **Consequence:** Dice barely moves, so an overlap-only report looks clean — but HD95 jumps to the distance of the stray blob, signalling an untrustworthy mask.

The stray blob adds only a handful of voxels, so Dice stays above 0.8, but HD95 explodes past 20mm because the worst-case boundary distance now reaches the far-away blob. Always pair Dice with a boundary metric.

**Reference:** Taha & Hanbury 2015; HD is very sensitive to outliers.

### 과다 분할: 높은 민감도, 낮은 정밀도 / Over-segmentation: high sensitivity, low precision

<a id="scenario-segmentation-over-segmentation"></a>

- **Stable ID:** `scenario-segmentation-over-segmentation`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 종양을 절대 놓치지 않도록 튜닝된 모델이라, 실제 종양보다 훨씬 넓은 영역을 칠하면서 건강한 조직까지 집어삼킵니다.
- **Modality:** 뇌 MRI (종양 분할)
- **At stake:** 이 마스크가 방사선 치료 계획을 좌우한다면, 과도하게 그려진 표적 윤곽(과대 윤곽화) 안의 건강한 뇌까지 방사선이 조사됩니다.
- **Consequence:** 민감도는 거의 완벽하지만 정밀도는 무너집니다. 예측한 픽셀 대부분이 위양성이기 때문입니다.

예측 A는 정답 전체를 덮지만(민감도 ≈ 1) 면적이 훨씬 커서 정밀도가 낮습니다. 민감도만 보면 과다 분할을 오히려 잘한 것으로 쳐 주게 되니, 정밀도와 반드시 함께 읽어야 합니다.

**Reference:** Metrics Reloaded — sensitivity vs precision trade-off.

#### English

- **Situation:** A tumor model is tuned to never miss disease, so it paints a much larger region than the true tumor, swallowing healthy tissue.
- **Modality:** Brain MRI (tumor segmentation)
- **At stake:** If this mask drives radiotherapy planning, healthy brain inside the over-drawn margin would be irradiated.
- **Consequence:** Sensitivity is near-perfect, but precision collapses — most predicted voxels are false positives.

Prediction A covers the whole GT (sensitivity ≈ 1) but its area is far larger, so precision is low. Sensitivity alone rewards over-segmentation; it must be read together with precision.

**Reference:** Metrics Reloaded — sensitivity vs precision trade-off.

### 작은 병변에서의 Dice 불안정성 / Small-lesion Dice instability

<a id="scenario-segmentation-small-lesion-instability"></a>

- **Stable ID:** `scenario-segmentation-small-lesion-instability`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 두 판독자가 같은 아주 작은 열공성 경색(lacunar infarct)을 1픽셀 경계 차이로 분할합니다. 큰 장기였다면 보이지도 않을 차이입니다.
- **Modality:** 뇌 MRI (작은 허혈 병변)
- **At stake:** Dice가 분할 품질의 합격/불합격 기준으로 사용되고 있습니다.
- **Consequence:** 작은 병변에서는 이 작은 오프셋 하나가 Dice를 급격히 떨어뜨립니다. 반면 같은 오프셋도 큰 구조에서는 Dice를 거의 떨어뜨리지 못합니다.

반지름 5픽셀 병변에서는 4픽셀만 어긋나도 Dice가 벌써 1.0에서 한참 아래로 떨어집니다. 같은 이동량이라도 큰 장기에서는 무시할 만한 수준입니다. 결국 Dice는 아주 작은 구조에서 불안정합니다.

**Reference:** Metrics Reloaded — small-structure instability of Dice.

#### English

- **Situation:** Two readers segment the same tiny lacunar infarct with a one-voxel boundary disagreement. On a large organ this would be invisible.
- **Modality:** Brain MRI (small ischemic lesion)
- **At stake:** Dice is being used as a pass/fail gate on segmentation quality.
- **Consequence:** On the small lesion the identical small offset drops Dice dramatically, while the same offset barely dents Dice on a large structure.

A 4-pixel shift on a 5-pixel-radius lesion already pushes Dice well below 1.0; the same absolute shift on a large organ would be negligible. Dice is unstable for very small structures.

**Reference:** Metrics Reloaded — small-structure instability of Dice.

### 수술 계획을 위한 간 종양 절제연 / Liver tumor margin for surgical planning

<a id="scenario-segmentation-liver-margin"></a>

- **Stable ID:** `scenario-segmentation-liver-margin`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 간 종양 마스크가 전반적으로는 정답과 잘 겹치지만, 외과의가 정확한 절제연을 요구하는 바로 그 부위에서 경계의 한쪽 엽(lobe)이 바깥으로 부풀어 있습니다.
- **Modality:** 조영증강 복부 CT (수술 계획)
- **At stake:** 절제연은 경계에서 곧장 읽어내기 때문에, 국소적인 돌출은 너무 많이 잘라내거나 너무 적게 잘라낸다는 뜻이 됩니다.
- **Consequence:** Dice는 허용 가능해 보일 만큼 높지만, HD95는 절제연을 따라 임상적으로 의미 있는 국소 경계 오차를 드러냅니다.

부풀어 오른 절제연은 연속된 픽셀 덩어리를 더하므로 Dice는 높게 유지됩니다. 그러나 HD95는 돌출의 깊이만큼 올라갑니다. 수술 절제연에서는 경계 지표를 타협할 수 없습니다. Dice 하나만 믿으면 엉뚱한 마스크를 통과시키게 됩니다.

**Reference:** Medical Segmentation Decathlon / KiTS23 — Dice + surface metric.

#### English

- **Situation:** A liver-tumor mask overlaps the truth well overall, but one lobe of the boundary bulges outward where the surgeon needs an accurate resection margin.
- **Modality:** Contrast-enhanced abdominal CT (surgical planning)
- **At stake:** The resection margin is read directly off the boundary; a local bulge means cutting too much or too little.
- **Consequence:** Dice is high enough to look acceptable, yet HD95 reveals a clinically meaningful local boundary error along the margin.

The bulging margin adds a contiguous slab of voxels, so Dice stays high, but HD95 climbs to the depth of the bulge. For surgical margins, a boundary metric is non-negotiable — Dice alone certifies the wrong thing.

**Reference:** Medical Segmentation Decathlon / KiTS23 — Dice + surface metric.

### 순위는 일치, 크기는 불일치 (Dice 대 HD95) / Rank agrees, magnitude disagrees (Dice vs HD95)

<a id="scenario-segmentation-rank-agree-magnitude-disagree"></a>

- **Stable ID:** `scenario-segmentation-rank-agree-magnitude-disagree`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 두 후보 모델을 비교합니다. Dice로는 거의 동점이라, Dice만 보는 리더보드라면 사실상 동전 던지기로 우열을 가리는 셈입니다.
- **Modality:** 복부 CT (장기 분할)
- **At stake:** 배포를 위한 모델 선택이 위원회가 어떤 요약 지표를 신뢰하느냐에 달려 있습니다.
- **Consequence:** 모델 A와 B는 Dice가 거의 같지만, B에는 멀리 뻗은 경계 돌기가 있어서 HD95 차이는 큰 폭으로 벌어집니다.

두 예측 모두 면적이 같은 작은 돌기를 더하므로 Dice 차이는 무시할 만합니다. 그런데 B의 돌기는 훨씬 바깥에 있어 HD95가 훨씬 큽니다. 겹침 순위가 같아도 그 뒤에 큰 경계 품질 격차가 숨어 있을 수 있습니다.

**Reference:** Metrics Reloaded — overlap and boundary metrics answer different questions.

#### English

- **Situation:** Two candidate models are compared. On Dice they are nearly tied, so a Dice-only leaderboard would call it a coin flip.
- **Modality:** Abdominal CT (organ segmentation)
- **At stake:** Model selection for deployment hinges on which summary metric the committee trusts.
- **Consequence:** Model A and B share almost identical Dice, but their HD95 differ by a wide margin because B has a far-flung boundary spur.

Both predictions add a tiny equal-area spur, so their Dice gap is negligible — yet B's spur sits much farther out, so its HD95 is far larger. Identical overlap ranking can hide a large boundary-quality gap.

**Reference:** Metrics Reloaded — overlap and boundary metrics answer different questions.

### 빈 사례: 병변은 없지만 위양성 하나 / Empty case: no lesion, but one false positive

<a id="scenario-segmentation-empty-negative-case"></a>

- **Stable ID:** `scenario-segmentation-empty-negative-case`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 정말로 정상인 검사라 대상 병변이 하나도 없는데도, 모델이 엉뚱한 검출 하나를 내놓습니다.
- **Modality:** 뇌 MRI (선별, 음성 사례)
- **At stake:** 정답이 비어 있는 사례야말로 퇴화(degenerate) 지표를 어떻게 처리할지 정한 정책이 비로소 드러나는 지점입니다. 통상의 공식으로는 Dice, HD95, NSD가 모두 정의되지 않습니다.
- **Consequence:** 지표를 어떻게 채점하느냐(Dice는 1점 / 0점 / 정의 안 함, 거리는 정의 안 함 / 대각선 / 고정값)는 모델에 관한 사실이 아니라 정책 선택입니다.

정답이 비어 있고 예측이 위양성이면 모든 겹침·거리 지표가 퇴화 상태에 빠집니다. 플레이그라운드에서 empty-Dice와 empty-distance 정책을 바꿔 보면, 마스크는 그대로인데 보고되는 숫자만 달라집니다. 그러니 어떤 정책을 쓰는지 반드시 밝혀야 합니다.

**Reference:** Metrics Reloaded — handling of empty / negative cases and degenerate metrics.

#### English

- **Situation:** A genuinely normal scan has no target lesion at all, yet the model emits a single spurious detection.
- **Modality:** Brain MRI (screening, negative case)
- **At stake:** Empty ground-truth cases are where degenerate-metric policy decisions bite: Dice, HD95, and NSD are all undefined in the usual formula.
- **Consequence:** How the metric is scored (one / zero / undefined for Dice; undefined / diagonal / fixed for distances) is a policy choice, not a fact about the model.

With empty GT and a false-positive prediction, every overlap and distance metric hits a degenerate branch. Toggle the empty-Dice and empty-distance policies in the Playground to see the reported numbers change with no change to the masks — the policy must be stated explicitly.

**Reference:** Metrics Reloaded — handling of empty / negative cases and degenerate metrics.

### 끊어진 혈관 위상 (clDice 맛보기) / Broken vessel topology (clDice teaser)

<a id="scenario-segmentation-broken-vessel-topology"></a>

- **Stable ID:** `scenario-segmentation-broken-vessel-topology`
- **Task:** `segmentation`

#### 한국어

- **Situation:** 혈관 분할 모델이 픽셀 겹침으로는 좋은 마스크를 만들어 내지만, 정작 중심선(centerline)이 끊겨 한 분지가 두 조각으로 갈라져 있습니다.
- **Modality:** CT 혈관조영 (관 모양 구조)
- **At stake:** 혈관과 기도에서는 연결성(connectivity)이 중요합니다. 중심선이 끊겨 있으면 실제로는 없는 폐색(occlusion)이 있는 것처럼 비칠 수 있습니다.
- **Consequence:** 대부분의 픽셀이 겹치므로 Dice와 IoU는 멀쩡해 보입니다. 그러나 위상은 틀렸고, 이는 겹침 지표로는 볼 수 없는 부분입니다.

예측 A는 혈관 한가운데에 작은 틈을 남깁니다. 복셀 Dice는 거의 영향을 받지 않지만, 구조는 이제 끊어진 두 조각이 됩니다. clDice / 중심선 Dice 같은 위상 인식(topology-aware) 지표는 겹침 지표가 놓치는 바로 이 단절을 잡아내려고 설계된 것입니다.

**Reference:** Shit et al., clDice (CVPR 2021) — topology-preserving tubular metric.

#### English

- **Situation:** A vessel-segmentation model produces a mask with high voxel overlap, but the centerline is broken — a branch is disconnected into two pieces.
- **Modality:** CT angiography (tubular structure)
- **At stake:** For vessels and airways, connectivity matters: a broken centerline can imply an occlusion that is not really there.
- **Consequence:** Dice and IoU look fine because most voxels overlap, yet the topology is wrong — exactly what overlap metrics cannot see.

Prediction A drops a small gap in the middle of the vessel. Voxel Dice is barely affected, but the structure is now two disconnected pieces. Topology- aware metrics such as clDice / centerline Dice are designed to catch exactly this break that overlap metrics miss.

**Reference:** Shit et al., clDice (CVPR 2021) — topology-preserving tubular metric.

# 객체 검출 / Image Detection

<a id="topic-detection"></a>

**Stable ID:** `topic-detection`

### 한국어 개요

검출 지표는 서로 맞물린 두 가지 질문에 답합니다. 객체가 어디에 있는지, 그리고 모델이 그 판단을 얼마나 확신하는지입니다. 무슨 수치든 계산하기 전에 매칭 규칙부터 고정해야 합니다. 위치 판정 기준(IoU 또는 거리 임계값)과 신뢰도 임계값, 예측과 정답 객체를 일대일로 짝짓는 규칙이 여기에 해당합니다. 정밀도와 재현율, F1, 그리고 임계값에 의존하지 않는 요약 지표인 AP와 mAP가 모두 이 매칭에서 나옵니다. 의료 병변 검출에서는 여기에 FROC와 고정된 거짓양성 예산에서 보고하는 민감도가 더해집니다. 검진에서는 병변을 놓치는 비용과 거짓 경보를 하나 더 내는 비용이 서로 대칭적이지 않기 때문입니다.

### English overview

Detection metrics answer two coupled questions: where is the object, and how confident is the model? Before any number can be computed you must fix the matching rules — a localization criterion (IoU or distance threshold), a confidence threshold, and a one-to-one pairing of predictions to ground-truth objects. From those matches come precision, recall, F1, and the threshold-free summaries AP and mAP. Medical lesion detection adds FROC and sensitivity reported at a fixed false-positive budget, because in screening the cost of a missed lesion and the cost of an extra false alarm are not symmetric.

## 매칭 & IoU (일대일) / Matching & IoU (one-to-one)

<a id="metric-detection-matching"></a>

- **Stable ID:** `metric-detection-matching`
- **Aliases:** matching, MATCHING, Matching & IoU (one-to-one), 매칭 & IoU (일대일), one-to-one, 일대일
- **Task:** `detection`

### Formula

```math
\mathrm{IoU} = \frac{|A \cap B|}{|A \cup B|}
```

### 한국어

검출 지표는 예측이 정답 객체와 매칭되는지부터 따집니다. 박스 검출에서 위치 판정 기준은 예측 박스 A와 정답 박스 B의 교집합/합집합(IoU)입니다. IoU 임계값이 0.5라면 IoU >= 0.5인 예측은 참양성(TP), IoU < 0.5인 예측은 거짓양성(FP, 매칭되지 않음)이 됩니다. 매칭은 일대일로 이루어집니다. 정답 객체 하나에는 단 하나의 예측 — 가장 높은 점수를 받았거나 가장 잘 겹치는 예측 — 만 매칭될 수 있고, 같은 객체를 겹쳐 예측하면 그 중복분은 거짓양성으로 집계됩니다.

#### 특징

- IoU는 박스 기반 검출에서 표준으로 쓰이는 위치 판정 기준입니다.
- 점(point)이나 후보(candidate) 검출에서는 IoU 대신 거리 임계값을 씁니다.
- 매칭할 때는 신뢰도 임계값과 평가 단위(병변별·영상별·스캔별)도 함께 고정해야 합니다.
- 탐욕적(greedy) 매칭은 신뢰도가 가장 높은 예측부터 할당합니다.

#### 주의점

- 한 객체에 박스를 중복으로 그려도 추가 점수는 없으며, 오히려 거짓양성이 됩니다.
- 비최대 억제(Non-Maximum Suppression, NMS)는 평가 전에 한 객체에 대한 이러한 중복 검출을 제거해 FP로 집계되지 않게 하는 표준 단계입니다.
- 하나의 정답 객체를 두 개의 참양성으로 쪼개어 인정할 수는 없습니다.
- IoU 임계값을 바꾸면 어떤 예측이 매칭으로 집계되는지가 달라지고, 따라서 이후의 모든 지표가 함께 바뀝니다.

#### 함께 보는 지표

TP/FP/FN를 정의합니다. 한 병변에 대한 중복 검출은 FP가 됩니다.

### English

Detection metrics start by deciding whether a prediction matches a ground-truth object. For box detection the localization criterion is the intersection-over-union of the predicted box A and the ground-truth box B: at an IoU threshold of 0.5, a prediction with IoU >= 0.5 is a true positive and one with IoU < 0.5 is a false positive (unmatched). Matching is one-to-one: one ground-truth object can be matched to only one prediction — the highest-scoring or best-overlapping one — and any duplicate prediction on the same object is counted as a false positive.

#### Features

- IoU is the standard localization criterion for box-based detection.
- Point or candidate detection can use a distance threshold instead of IoU.
- Matching must also fix a confidence threshold and an evaluation unit (lesion-, image-, or scan-level).
- Greedy matching assigns the highest-confidence prediction first.

#### Caveats

- Duplicate boxes on one object earn no extra credit — they become false positives.
- Non-Maximum Suppression (NMS) is the standard step that removes these duplicate detections on one object before evaluation, so they are not counted as FPs.
- A single ground-truth object cannot be split across two true positives.
- Changing the IoU threshold changes which predictions count as matched, and therefore every downstream metric.

#### Complements

Defines TP/FP/FN; a duplicate detection on one lesion becomes an FP.

## 정밀도 (Precision) / Precision

<a id="metric-detection-precision"></a>

- **Stable ID:** `metric-detection-precision`
- **Aliases:** precision, PRECISION, Precision, 정밀도 (Precision)
- **Task:** `detection`

### Formula

```math
\mathrm{Precision} = \frac{TP}{TP + FP}
```

### 한국어

정밀도는 예측한 객체 중 실제로 맞은 비율을 잽니다. 정밀도가 낮으면 그만큼 모델이 거짓양성 검출을 많이 만들어낸다는 뜻입니다.

#### 특징

- 거짓양성에 민감합니다.
- 매칭을 끝낸 뒤 고정된 신뢰도 임계값에서 계산합니다.

#### 주의점

- 정밀도가 높아도 객체를 얼마나 놓쳤는지는 알 수 없습니다.
- 보수적인 모델은 병변을 많이 놓치면서도 정밀도는 높게 나올 수 있습니다.

#### 함께 보는 지표

재현율(그리고 임계값을 훑는 AP)과 함께 보고하세요.

### English

Precision measures how many of the predicted objects are correct. Low precision means the model produces many false-positive detections.

#### Features

- Sensitive to false positives.
- Computed at a fixed confidence threshold after matching.

#### Caveats

- High precision alone does not show how many objects were missed.
- A conservative model can post high precision while missing many lesions.

#### Complements

Report with Recall (and AP, which sweeps the threshold).

## 재현율 / 민감도 (Recall / Sensitivity) / Recall / Sensitivity

<a id="metric-detection-recall"></a>

- **Stable ID:** `metric-detection-recall`
- **Aliases:** recall, RECALL, Recall / Sensitivity, 재현율 / 민감도 (Recall / Sensitivity), Recall, Sensitivity
- **Task:** `detection`

### Formula

```math
\mathrm{Recall} = \mathrm{Sensitivity} = \frac{TP}{TP + FN}
```

### 한국어

재현율은 정답 객체 중 실제로 검출된 비율을 잽니다. 재현율이 낮으면 그만큼 놓친 객체가 많다는 뜻이고, 병변을 놓치는 것이 가장 큰 손실인 검진에서 가장 중요한 수치입니다.

#### 특징

- 거짓음성(놓친 객체)에 민감합니다.
- 검출에서는 민감도와 같은 개념입니다.

#### 주의점

- 재현율만으로는 거짓양성 부담에 대해 아무것도 알 수 없습니다.
- 박스를 마구 예측하면 재현율은 부풀릴 수 있지만 그만큼 정밀도가 무너집니다.

#### 함께 보는 지표

정밀도와 함께 보고하세요. 병변 검출이라면 FROC로 스캔당 FP까지 같이 보고하세요.

### English

Recall measures how many of the ground-truth objects were detected. Low recall means many missed objects — the count that matters most in screening, where a missed lesion is the costly error.

#### Features

- Sensitive to false negatives (missed objects).
- Identical to sensitivity in detection.

#### Caveats

- Recall says nothing about false-positive burden on its own.
- Recall can be inflated by predicting many boxes, which destroys precision.

#### Complements

Report with Precision; in lesion detection, report with FP/scan via FROC.

## F1 점수 / F1 score

<a id="metric-detection-f1"></a>

- **Stable ID:** `metric-detection-f1`
- **Aliases:** f1, F1, F1 score, F1 점수
- **Task:** `detection`

### Formula

```math
F_1 = \frac{2 \times \mathrm{Precision} \times \mathrm{Recall}}{\mathrm{Precision} + \mathrm{Recall}}
```

### 한국어

F1은 정밀도와 재현율의 조화 평균으로, 고정된 신뢰도 임계값 하나에서 두 지표를 한 수치로 묶어 보여줍니다.

#### 특징

- 정밀도와 재현율을 하나의 수치로 균형 있게 담아냅니다.
- 단일 운영 임계값이 의미를 가질 때 유용합니다.

#### 주의점

- F1은 선택한 신뢰도 임계값에 의존합니다.
- AP처럼 모든 임계값에 걸친 동작을 요약하지는 못합니다.

#### 함께 보는 지표

임계값에 의존하므로, 임계값에 의존하지 않는 요약으로는 AP를 보고하세요.

### English

F1 is the harmonic mean of precision and recall, summarizing both at a single fixed confidence threshold.

#### Features

- Balances precision and recall in one number.
- Useful when a single operating threshold is meaningful.

#### Caveats

- F1 depends on the chosen confidence threshold.
- It does not summarize behavior across all thresholds the way AP does.

#### Complements

Threshold-dependent; report AP for a threshold-free summary.

## 평균 정밀도 (AP) / Average Precision (AP)

<a id="metric-detection-ap"></a>

- **Stable ID:** `metric-detection-ap`
- **Aliases:** ap, AP, Average Precision (AP), 평균 정밀도 (AP)
- **Task:** `detection`

### Formula

```math
\mathrm{AP} = \int_0^1 p(r)\,dr
```

### 한국어

AP(Average Precision)는 신뢰도 임계값에 걸친 정밀도-재현율 곡선 전체를 한 수치로 요약합니다. 여기서 p(r)은 재현율 r에서의 정밀도입니다. AP는 신뢰도 순위와 위치 정확성을, 임계값에 의존하지 않는 하나의 점수로 묶어냅니다.

#### 특징

- 객체 검출 벤치마크에서 가장 널리 쓰이는 요약 지표입니다.
- 올바른 검출에 거짓 검출보다 높은 신뢰도를 매기는 모델일수록 점수가 높아집니다.
- 매칭에 쓴 IoU 임계값(또는 위치 판정 기준)에 따라 값이 달라집니다.

#### 주의점

- AP는 정밀도 포락선(precision envelope)의 아래 넓이입니다 — 각 재현율에서 그 이상의 재현율에서 얻는 최대 정밀도를 취해 정밀도를 단조 비증가로 만든 곡선으로, 들쭉날쭉한(saw-tooth) 원본 PR 곡선의 넓이가 아닙니다. 적분 전에 이 들쭉날쭉한 곡선을 먼저 매끄럽게 다듬습니다.
- AP는 IoU 임계값에 의존하므로 AP50, AP75, AP@[.5:.95]를 명시적으로 표기하세요.
- 보간 방식(VOC 11점, all-points, COCO 101점)에 따라 수치가 달라지므로 어떤 방식인지 반드시 밝혀야 합니다.
- AP는 곡선 전체를 적분하므로 어느 단일 운영 임계값의 성능도 그대로 반영하지는 않습니다.

#### 함께 보는 지표

AP50과 AP75를 함께(또는 AP@[.5:.95]를) 보고하세요. AP50은 높은데 AP75가 낮으면 위치 판정이 느슨하다는 뜻입니다.

### English

Average Precision summarizes the entire precision-recall curve across confidence thresholds, where p(r) is precision at recall r. It combines confidence ranking with localization correctness into one threshold-free score.

#### Features

- The dominant summary metric in object-detection benchmarks.
- Rewards a model that ranks correct detections above false ones by confidence.
- Depends on the IoU threshold (or localization criterion) used for matching.

#### Caveats

- AP is the area under the PRECISION ENVELOPE — precision made monotonically non-increasing by taking, at each recall, the maximum precision at any recall >= that recall — NOT the raw saw-toothed PR area. This smooths the zig-zags before integrating.
- AP depends on the IoU threshold — quote AP50, AP75, or AP@[.5:.95] explicitly.
- The interpolation convention (VOC 11-point, all-points, COCO 101-point) must be stated because each gives a different number.
- AP integrates the whole curve, so it is invariant to a single operating threshold.

#### Complements

Report AP50 AND AP75 (or AP@[.5:.95]): a high AP50 with low AP75 means loose localization.

## 평균 AP (mAP) / mean Average Precision (mAP)

<a id="metric-detection-map"></a>

- **Stable ID:** `metric-detection-map`
- **Aliases:** map, MAP, mean Average Precision (mAP), 평균 AP (mAP), mAP
- **Task:** `detection`

### Formula

```math
\mathrm{mAP} = \frac{1}{N}\sum_{i=1}^{N} \mathrm{AP}_i
```

### 한국어

mAP는 객체 클래스나 여러 IoU 임계값, 또는 둘 모두에 걸쳐 AP를 평균낸 값입니다. 클래스별·임계값별 검출 품질을 하나의 대표 수치로 모읍니다.

#### 특징

- 클래스 및/또는 IoU 임계값에 걸쳐 AP를 평균냅니다.
- 대부분의 검출 챌린지에서 순위를 정하는 대표 지표입니다.

#### 주의점

- 평균을 내고 나면 어떤 클래스나 IoU 임계값이 점수를 좌우하는지가 가려집니다.
- 평균을 내는 축(클래스 vs IoU 임계값)을 반드시 밝혀야 합니다.

#### 함께 보는 지표

클래스/IoU에 걸쳐 평균낸 값이므로, 불균형을 보려면 클래스별 AP를 살펴보세요.

### English

mAP is the mean of AP, averaged over object classes, over multiple IoU thresholds, or over both. It condenses per-class and per-threshold detection quality into one headline number.

#### Features

- Averages AP across classes and/or IoU thresholds.
- The headline ranking metric for most detection challenges.

#### Caveats

- Averaging hides which class or IoU threshold drives the score.
- The averaging axis (classes vs IoU thresholds) must be specified.

#### Complements

Average over classes/IoU; inspect per-class AP for imbalance.

## AP50 (느슨한 위치 판정) / AP50 (loose localization)

<a id="metric-detection-ap50"></a>

- **Stable ID:** `metric-detection-ap50`
- **Aliases:** ap50, AP50, AP50 (loose localization), AP50 (느슨한 위치 판정), loose localization, 느슨한 위치 판정
- **Task:** `detection`

### Formula

```math
\mathrm{AP50} = \mathrm{AP}\,|_{\mathrm{IoU}=0.50}
```

### 한국어

AP50은 IoU 임계값 0.50에서 계산한 AP로, 박스 위치가 대충 맞기만 해도 정답으로 쳐 주는 비교적 느슨한 위치 판정 기준입니다.

#### 특징

- 박스를 다소 부정확하게 그려도 너그럽게 봅니다.
- 단일 AP 값으로 가장 흔히 보고됩니다.

#### 주의점

- AP50이 높다고 위치 정확성까지 보장되는 것은 아닙니다.
- 박스가 실제로 얼마나 정밀한지 보려면 AP75와 비교해야 합니다.

#### 함께 보는 지표

둘을 비교하면 위치 판정의 엄격함을 읽을 수 있습니다.

### English

AP50 is AP computed at an IoU threshold of 0.50 — a relatively loose localization criterion under which approximate box placement is still counted as correct.

#### Features

- Forgiving of imprecise box placement.
- Often the most reported single AP value.

#### Caveats

- A high AP50 does not guarantee accurate localization.
- Compare against AP75 to see how tight the boxes really are.

#### Complements

Compare the two to read localization tightness.

## AP75 (엄격한 위치 판정) / AP75 (strict localization)

<a id="metric-detection-ap75"></a>

- **Stable ID:** `metric-detection-ap75`
- **Aliases:** ap75, AP75, AP75 (strict localization), AP75 (엄격한 위치 판정), strict localization, 엄격한 위치 판정
- **Task:** `detection`

### Formula

```math
\mathrm{AP75} = \mathrm{AP}\,|_{\mathrm{IoU}=0.75}
```

### 한국어

AP75는 IoU 임계값 0.75에서 계산한 AP로, 검출을 정답으로 쳐 주려면 박스를 더 정확히 맞춰야 하는 엄격한 기준입니다.

#### 특징

- 박스가 딱 맞게 잘 놓일수록 점수가 높아집니다.
- 위치 품질을 판단하려면 AP50과 함께 읽어야 합니다.

#### 주의점

- AP50은 높은데 AP75가 낮다면, 모델이 객체를 찾기는 해도 위치를 느슨하게 잡고 있다는 뜻입니다.
- 작거나 경계를 잡기 어려운 구조에서는 AP75가 급격히 떨어지기도 합니다.

#### 함께 보는 지표

둘을 비교하면 위치 판정의 엄격함을 읽을 수 있습니다.

### English

AP75 is AP computed at an IoU threshold of 0.75 — a stricter criterion that requires more accurate box placement to count a detection as correct.

#### Features

- Rewards tight, well-localized boxes.
- Read together with AP50 to judge localization quality.

#### Caveats

- If AP50 is high but AP75 is low, the model finds objects but localizes them loosely.
- AP75 can drop sharply on small or hard-to-bound structures.

#### Complements

Compare the two to read localization tightness.

## AP@[.5:.95] (COCO) / AP@[.5:.95] (COCO)

<a id="metric-detection-apRange"></a>

- **Stable ID:** `metric-detection-apRange`
- **Aliases:** apRange, APRANGE, AP@[.5:.95] (COCO), COCO
- **Task:** `detection`

### Formula

```math
\mathrm{AP}_{[.5:.95]} = \frac{1}{10}\sum_{t \in \{.5,.55,\dots,.95\}} \mathrm{AP}\,|_{\mathrm{IoU}=t}
```

### 한국어

AP@[.5:.95]는 0.50부터 0.95까지 0.05 간격으로 잡은 열 개의 IoU 임계값에 걸쳐 AP를 평균냅니다. IoU 임계값을 훑어가며 채점하므로 한 기준점이 아니라 전 범위에 걸친 위치 품질을 봅니다.

#### 특징

- COCO의 핵심 지표로, 위치를 꾸준히 정확하게 맞출수록 점수가 높아집니다.
- 느슨한 임계값에서만 매칭되는 모델에는 불이익을 줍니다.

#### 주의점

- AP50보다 까다롭다 보니 절댓값은 더 낮게 나옵니다.
- 각 IoU 임계값마다 PR 곡선을 다시 계산해야 해서 비용이 더 큽니다.

#### 함께 보는 지표

여러 IoU 임계값에 걸친 위치 품질을 요약합니다.

### English

AP@[.5:.95] averages AP across the ten IoU thresholds from 0.50 to 0.95 in steps of 0.05. By sweeping the IoU threshold it evaluates localization quality across the whole range rather than at one cutoff.

#### Features

- The primary COCO metric; rewards consistent localization.
- Penalizes models that match only at loose thresholds.

#### Caveats

- More demanding than AP50, so absolute values look lower.
- Recomputes the PR curve at each IoU threshold, which is more expensive.

#### Complements

Summarizes localization quality across IoU thresholds.

## FROC (Free-response ROC) / FROC (Free-response ROC)

<a id="metric-detection-froc"></a>

- **Stable ID:** `metric-detection-froc`
- **Aliases:** froc, FROC, FROC (Free-response ROC), Free-response ROC
- **Task:** `detection`

### Formula

```math
y = \mathrm{Sensitivity}, \quad x = \frac{\#\,FP}{\text{image or scan}}
```

### 한국어

FROC 곡선은 병변 단위 민감도(y)를 영상당 또는 스캔당 거짓양성 개수(x)에 대해 그립니다. 거짓양성 부담을 그대로 드러내면서 병변을 얼마나 잡아내는지를 함께 봅니다. 영상이나 스캔 하나에 병변이 여럿 있을 수 있는 상황에 잘 맞는 틀입니다.

#### 특징

- 의료 병변 검출과 CAD(컴퓨터 보조 진단)의 표준입니다.
- 영상이나 스캔당 여러 병변을 함께 다룹니다.
- 원하는 거짓양성 수준이 어디든 그 지점에서 민감도를 읽어낼 수 있습니다.
- 전체 슬라이드 병리에도 쓰입니다 — CAMELYON16은 전이 검출을 FROC로 채점하며, 민감도를 전체 슬라이드 영상당 FP에 대해 그립니다(전체 슬라이드 영상은 사실상 하나의 스캔이므로, DeepLesion의 2D 영상당 FP와는 같은 단위가 아닙니다).

#### 주의점

- FROC는 ROC가 아닙니다: x축은 스캔/영상당 거짓양성 개수(COUNT, 보통 로그 스케일)로 상한이 없으며, [0, 1] 범위의 거짓양성 비율이 아닙니다. 따라서 ROC식 AUC가 존재하지 않습니다.
- 후보 검출을 늘리면 민감도는 올라가지만 스캔당 FP도 함께 올라갑니다.
- 단일 민감도 수치를 보고할 때는 반드시 곡선을 함께 제시해야 합니다.
- 영상당 FP와 스캔당 FP는 서로 다른 단위이므로 혼동하면 안 됩니다.

#### 함께 보는 지표

민감도를 스캔당 FP와 함께 묶습니다. FP 예산 없는 민감도 수치는 의미가 없습니다.

### English

The FROC curve plots lesion-level sensitivity (y) against the number of false positives per image or per scan (x). It evaluates how many lesions are caught while making the false-positive burden explicit — the right framing when one image or scan can contain several lesions.

#### Features

- Standard for medical lesion detection and CAD.
- Handles multiple lesions per image or scan.
- Lets you read off sensitivity at any chosen false-positive level.
- Used for whole-slide pathology too — CAMELYON16 scores metastasis detection by FROC, plotting sensitivity against FP per whole-slide image (a whole-slide image is effectively a scan, so this is not the same unit as DeepLesion's per-2D-image FP).

#### Caveats

- FROC is NOT ROC: the x-axis is an unbounded false-positive COUNT per scan/image (usually on a log scale), not a false-positive rate in [0, 1], so there is no ROC-style AUC.
- Adding more candidate detections raises sensitivity but also raises FP/scan.
- A curve must be reported alongside any single sensitivity number.
- FP/image and FP/scan are different units — do not conflate them.

#### Complements

Pairs sensitivity WITH FP/scan; a sensitivity number is meaningless without its FP budget.

## 고정 영상당 FP 또는 스캔당 FP에서의 민감도 / Sensitivity at fixed FP/image or FP/scan

<a id="metric-detection-sensAtFp"></a>

- **Stable ID:** `metric-detection-sensAtFp`
- **Aliases:** sensAtFp, SENSATFP, Sensitivity at fixed FP/image or FP/scan, 고정 영상당 FP 또는 스캔당 FP에서의 민감도
- **Task:** `detection`

### Formula

```math
\mathrm{Score} = \frac{1}{|F|}\sum_{f \in F} \mathrm{Sensitivity}\,(\mathrm{FP} \le f)
```

### 한국어

FROC 곡선을 미리 정해 둔 거짓양성 예산 한두 곳에서 읽으면, 고정된 거짓양성 조건에서의 검출 민감도를 보고할 수 있습니다. 예를 들어 LUNA16은 스캔당 FP가 {1/8, 1/4, 1/2, 1, 2, 4, 8}인 일곱 개 수준에 걸쳐 민감도를 평균내고, DeepLesion은 영상당 거짓양성 5개에서의 민감도를 보고하며, CAMELYON16은 전체 슬라이드 전이 검출을 FROC로 채점하면서 민감도를 전체 슬라이드 영상당 평균 거짓양성에 대해 읽습니다(전체 슬라이드 영상은 사실상 하나의 스캔이므로, 그 FP 단위는 DeepLesion의 2D 영상당 FP가 아닙니다).

#### 특징

- 임상적으로 의미 있는 FP 예산에서의 성능을 곧바로 알려 줍니다.
- CAD 환경에서는 임계값에 의존하지 않는 단일 요약보다 해석하기 쉽습니다.
- 여러 FP 수준을 평균내면 챌린지 순위를 정하는 단일 점수가 나옵니다.
- 여러 모달리티에 걸칩니다 — LUNA16(CT, 스캔당 FP), DeepLesion(CT, 2D 영상당 FP), CAMELYON16(전체 슬라이드 병리, 전체 슬라이드 영상당 FP, 사실상 스캔).

#### 주의점

- 선택한 FP 예산은 그것이 대표하는 임상 워크플로와 맞아야 합니다.
- 영상당 FP 예산과 스캔당 FP 예산은 서로 바꿔 쓸 수 없습니다.
- 하나의 FP 수준에서의 점수는 다른 수준에서의 동작을 가립니다.

#### 함께 보는 지표

고정된 영상당 FP 또는 스캔당 FP 수준을 항상 함께 명시하세요.

### English

Reading the FROC curve at one or more predefined false-positive budgets reports detection sensitivity under a fixed false-positive condition. LUNA16, for example, averages sensitivity across the seven FP/scan levels {1/8, 1/4, 1/2, 1, 2, 4, 8}; DeepLesion reports sensitivity at 5 false positives per image; and CAMELYON16 scores whole-slide metastasis detection by FROC, reading sensitivity against the average false positives per whole-slide image (a whole-slide image is effectively a scan, so its FP unit is not DeepLesion's per-2D-image FP).

#### Features

- Directly states performance under a clinically meaningful FP budget.
- Easier to interpret than a single threshold-free summary in CAD settings.
- Averaging several FP levels gives a single challenge-ranking score.
- Spans modalities: LUNA16 (CT, FP/scan), DeepLesion (CT, FP per 2D image), and CAMELYON16 (whole-slide pathology, FP per whole-slide image, effectively a scan).

#### Caveats

- The chosen FP budget must match the clinical workflow it represents.
- FP/image and FP/scan budgets are not interchangeable.
- A score at one FP level hides behavior at the others.

#### Complements

Always state the fixed FP/image or FP/scan level.

## 지표 보완 관계 / Metric relationships

### 한국어

검출 수치는 어느 하나만으로는 믿을 수 없습니다. 위치 판정과 거짓양성 부담, 임계값 선택, 중복 억제는 서로 독립적인 네 개의 축인데, 어떤 대표 지표든 이 가운데 적어도 하나는 보지 못합니다. 한 축에서 받은 높은 점수가 다른 축에서의 실패를 가리지 못하도록, 지표를 서로 보완하는 쌍으로 묶어 보고해야 합니다. 의료 검출 벤치마크가 바로 이 방식을 강제합니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 느슨한 위치 판정 대 엄격한 위치 판정 — 병변과 대충 겹치되 중심에서 벗어난 박스도 그대로 정답으로 집계됩니다. | AP50 | IoU 기준을 높여, 위치 판정이 실제로 얼마나 엄격한지 드러내는 AP75 / AP@[.5:.95]. |
| 거짓양성 부담 — 민감도 수치는 병변을 몇 개 잡았는지는 알려주지만, 그 대가로 거짓 경보가 얼마나 났는지는 말해 주지 않습니다. | 민감도 단독 | 민감도를 명시적인 거짓양성 예산에 묶어 두는 FROC / 스캔당 FP. |
| 임계값 의존성 — 단일 신뢰도 임계값은 특정 운영점 하나가 돋보이도록 맞춰질 수 있습니다. | 단일 임계값에서의 F1 | 모든 임계값에 걸친 동작을 요약하는 AP / PR 곡선. |
| 중복 검출 — 병변 하나에 박스를 여러 개 쌓아 올려도 그 병변은 그대로 검출된 것으로 기록됩니다. | 재현율 | 같은 병변에 덧붙인 박스가 거짓양성이 되는, 일대일 매칭을 동반한 정밀도. |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| RSNA Pneumonia Detection | 흉부 X선 폐렴 음영 검출 | IoU 임계값에 걸쳐 평균낸 mAP | IoU 임계값을 훑으면서 음영을 찾았는지뿐 아니라 위치 판정이 얼마나 엄격한지까지 채점합니다. |
| LUNA16 | CT 폐 결절 검출 | FROC — 고정 스캔당 FP 수준 {1/8, 1/4, 1/2, 1, 2, 4, 8}에서의 평균 민감도 | 재현율만 내놓는 대신, 결절 민감도를 명시적인 스캔당 거짓양성 예산에 묶어 봅니다. |
| CAMELYON16 | 병리 전체 슬라이드 전이 검출 | FROC — 민감도 vs 전체 슬라이드 영상당 FP(스캔) | 전이 민감도와 함께 전체 슬라이드 영상당 거짓양성 부담까지 그대로 드러냅니다 — 그 FP 단위는 전체 슬라이드 영상(사실상 스캔)이지, DeepLesion의 2D 영상당 FP가 아닙니다. |
| DeepLesion | CT 범용 병변 검출 | 고정 영상당 FP에서의 민감도(예: 영상당 5 FP) | 영상당 임상적으로 의미 있는 거짓양성 예산에서의 검출 성능을 진술합니다. |

### English

No single detection number is trustworthy on its own. Localization, false-positive burden, threshold choice, and duplicate suppression are four independent axes, and every headline metric is blind to at least one of them. Report metrics in complementary pairs so a high score on one axis cannot hide a failure on another — exactly the pattern medical detection benchmarks enforce.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Loose vs strict localization — boxes that overlap the lesion approximately but sit off-center still count as correct. | AP50 | AP75 / AP@[.5:.95], which raise the IoU bar and expose how tight the localization really is. |
| False-positive burden — a sensitivity figure says how many lesions were caught but nothing about how many false alarms it cost. | Sensitivity alone | FROC / FP-per-scan, which pin sensitivity to an explicit false-positive budget. |
| Threshold dependence — a single confidence threshold can be tuned to flatter one operating point. | F1 at one threshold | AP / the PR curve, which summarize behavior across every threshold. |
| Duplicate detections — piling several boxes onto one lesion still registers that lesion as found. | Recall | Precision with one-to-one matching, where each extra box on the same lesion becomes a false positive. |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| RSNA Pneumonia Detection | Chest X-ray pneumonia opacity detection | mAP averaged across IoU thresholds | Scores localization tightness, not just whether the opacity was found, by sweeping the IoU threshold. |
| LUNA16 | Lung nodule detection on CT | FROC — average sensitivity at the fixed FP/scan levels {1/8, 1/4, 1/2, 1, 2, 4, 8} | Ties nodule sensitivity to an explicit per-scan false-positive budget rather than reporting recall alone. |
| CAMELYON16 | Whole-slide metastasis detection in pathology | FROC — sensitivity vs FP per whole-slide image (a scan) | Makes the false-positive burden per whole-slide image explicit alongside metastasis sensitivity — its FP unit is the whole-slide image (effectively a scan), not DeepLesion's per-2D-image FP. |
| DeepLesion | Universal lesion detection on CT | Sensitivity at a fixed FP/image (e.g. 5 FP/image) | States detection performance under a clinically meaningful false-positive budget per image. |

## 임상 시나리오 / Clinical scenarios

### LUNA16: 거짓양성에 파묻히는 폐결절 CAD / LUNA16: lung-nodule CAD drowning in false positives

<a id="scenario-detection-luna16-nodule-fp-burden"></a>

- **Stable ID:** `scenario-detection-luna16-nodule-fp-burden`
- **Task:** `detection`

#### 한국어

- **Situation:** 폐결절 CAD 시스템이 검진용 흉부 CT에서 후보를 표시합니다. 미세하고 대비가 낮은 결절을 잡으려면 임계값을 낮춰야 하는데, 그러면 방사선의가 일일이 기각해야 할 추가 표시가 스캔마다 쏟아집니다.
- **Modality:** 흉부 CT
- **At stake:** 악성 결절을 놓치면 암 진단이 늦어지고, 스캔당 거짓 표시가 과도하면 판독이 느려지고 경보 피로가 쌓입니다.
- **Consequence:** 스캔당 FP 1개를 허용하는 지점에서 민감도는 약 0.8이고, 스캔당 4 FP까지 올려도 여전히 0.8에 머뭅니다. 미세 결절은 임계값을 아주 낮춰야 비로소 드러나므로, 민감도를 끝까지 끌어올리려면 스캔당 4 FP를 한참 넘긴 약 5.4가 필요합니다. LUNA16 점수는 스캔당 FP가 {1/8, 1/4, 1/2, 1, 2, 4, 8}인 일곱 개 예산에 걸쳐 이 절충을 평균낸 값입니다.

같은 스캔을 보는 두 검출기입니다. A는 적극적이라 모든 결절을 잡지만(재현율 1.0) 스캔마다 거짓 표시를 잔뜩 남깁니다(정밀도 0.16). B는 보수적이라 거짓 표시는 거의 없지만(정밀도 1.0) 결절의 5분의 1을 놓칩니다(재현율 0.8). 재현율은 A를, 정밀도와 F1은 B를 가리킵니다. 어느 쪽을 쓸지는 놓친 암과 판독 피로 중 무엇이 더 비싼지에 달려 있으니, 재현율과 정밀도는 늘 함께 보세요.

**Reference:** Setio AAA, et al. Validation, comparison, and combination of algorithms for automatic detection of pulmonary nodules in CT images: the LUNA16 challenge. Medical Image Analysis. 2017.

#### English

- **Situation:** A lung-nodule CAD system flags candidates on screening chest CT. To catch the subtle, low-contrast nodules it must lower its threshold, which floods each scan with extra marks the radiologist must dismiss.
- **Modality:** Chest CT
- **At stake:** A missed malignant nodule delays a cancer diagnosis; an excess of false marks per scan slows reading and breeds alert fatigue.
- **Consequence:** At a tolerable 1 FP/scan sensitivity is about 0.8, and it stays 0.8 even at 4 FP/scan; the subtle nodule surfaces only at a very low threshold, so full sensitivity costs well past 4 FP/scan (about 5.4). The LUNA16 score averages this tradeoff across the seven FP/scan budgets {1/8, 1/4, 1/2, 1, 2, 4, 8}.

Two detectors, same scans. A is aggressive — it catches every nodule (recall 1.0) but buries each scan in false marks (precision 0.16). B is conservative — almost no false marks (precision 1.0) but it misses a fifth of the nodules (recall 0.8). Recall favors A; precision and F1 favor B. Which one you would deploy depends on whether a missed cancer or reader fatigue costs more — so read recall and precision together, never one alone.

**Reference:** Setio AAA, et al. Validation, comparison, and combination of algorithms for automatic detection of pulmonary nodules in CT images: the LUNA16 challenge. Medical Image Analysis. 2017.

### RSNA 폐렴: AP50은 높고 AP75는 낮다 / RSNA pneumonia: AP50 high, AP75 low

<a id="scenario-detection-rsna-ap50-vs-ap75"></a>

- **Stable ID:** `scenario-detection-rsna-ap50-vs-ap75`
- **Task:** `detection`

#### 한국어

- **Situation:** 한 모델이 흉부 X선에서 폐렴 음영 주위에 경계 박스를 그립니다. 모든 박스가 올바른 음영 위에 놓이지만 중심에서 살짝 벗어나 있어, 기준 박스와 대략 IoU 0.60으로 겹칩니다.
- **Modality:** 흉부 X선
- **At stake:** '음영을 검출했다'가 '딱 맞게 잡았다'까지 뜻해야 하는지가 쟁점입니다. 느슨한 박스도 판독자를 올바른 영역으로 안내하지만, 추적 측정의 근거가 되는 소견이라면 딱 맞는 박스가 더 중요합니다.
- **Consequence:** IoU 0.50에서는 세 음영이 모두 검출로 집계되어 AP50이 높습니다. 반면 IoU 0.75에서는 어떤 박스도 기준을 넘지 못해 AP75가 무너집니다. 같은 모델을 위치 정밀도로 다시 판정했을 뿐인데도 그렇습니다.

같은 음영을 보는 두 검출기입니다. A는 모두 찾지만 위치가 느슨해서 AP50은 높지만(1.0) AP@[.5:.95]는 낮습니다(0.30). B는 더 적은 음영에 대해 위치를 정확히 잡아 AP50은 낮지만(0.66) AP@[.5:.95]는 높습니다(0.66). AP50은 A를, AP@[.5:.95]는 B를 앞세웁니다. 어느 쪽이 더 딱 맞게 잡았는지는 어떤 IoU 기준으로 보느냐에 따라 뒤집히니, AP50·AP75·AP@[.5:.95]를 늘 함께 보세요.

**Reference:** RSNA Pneumonia Detection Challenge. 2018.

#### English

- **Situation:** A model draws bounding boxes around pneumonia opacities on chest X-rays. Every box lands on the right opacity but sits slightly off center, overlapping the reference box at roughly IoU 0.60.
- **Modality:** Chest X-ray
- **At stake:** Whether 'detected the opacity' should also mean 'localized it tightly'. A loose box still points the reader to the right region; a tight box matters more when the finding guides a follow-up measurement.
- **Consequence:** At IoU 0.50 all three opacities count as detected, so AP50 is high. At IoU 0.75 none of the boxes qualify, so AP75 collapses — the same model, judged by localization tightness.

Two detectors on the same opacities. A finds all of them but localizes loosely — high AP50 (1.0) yet low AP@[.5:.95] (0.30). B localizes tightly but on fewer opacities — lower AP50 (0.66) yet higher AP@[.5:.95] (0.66). AP50 ranks A first; AP@[.5:.95] ranks B first. Which detector localizes more tightly flips with the IoU bar you judge at, so quote AP50, AP75, and AP@[.5:.95] together rather than one in isolation.

**Reference:** RSNA Pneumonia Detection Challenge. 2018.

### DeepLesion: 영상당 거짓양성 5개에서의 민감도 / DeepLesion: sensitivity at 5 false positives per image

<a id="scenario-detection-deeplesion-sensitivity-at-fixed-fp"></a>

- **Stable ID:** `scenario-detection-deeplesion-sensitivity-at-fixed-fp`
- **Task:** `detection`

#### 한국어

- **Situation:** 범용 병변 검출기가 CT 한 단면에서 유형을 가리지 않고 병변을 표시합니다. 뚜렷한 병변은 확신 있게 표시되지만, 미세한 병변은 여러 거짓양성과 함께 낮은 점수에서야 드러납니다.
- **Modality:** CT (범용 병변 검출)
- **At stake:** 검토자가 영상당 거짓양성을 일정 수만큼 받아들이기로 했을 때 병변이 얼마나 잡히느냐가 관건입니다. DeepLesion은 영상당 5 FP에서의 민감도를 보고합니다.
- **Consequence:** 영상당 5 FP에서 민감도는 1.0에 도달하지만, 더 엄격한 영상당 1 FP에서는 0.5로 떨어집니다. 대표 수치는 그것을 측정한 FP 예산을 함께 밝혀야 비로소 의미가 있습니다.

같은 병변을 보는 두 검출기입니다. A는 민감도를 끝까지 끌어올리지만(재현율 1.0) 거짓 표시를 대가로 치르고(정밀도 0.40), B는 표시가 모두 정답이지만(정밀도 1.0) 병변의 4분의 1을 놓칩니다(재현율 0.75). 재현율은 A를, 정밀도와 F1은 B를 가리킵니다. 정밀도-재현율의 같은 갈림길이 병변 단위에서 다시 나타나는 셈입니다. 공정하게 보려면 거짓양성 예산을 먼저 정하고 그 지점의 민감도를 비교하세요.

**Reference:** Yan K, Wang X, Lu L, Summers RM. DeepLesion: automated mining of large-scale lesion annotations and universal lesion detection with deep learning. Journal of Medical Imaging. 2018.

#### English

- **Situation:** A universal lesion detector marks lesions of any type on a CT slice. Conspicuous lesions are flagged confidently; the subtle one surfaces only at a low score, alongside several false positives.
- **Modality:** CT (universal lesion detection)
- **At stake:** How many lesions are caught once the reviewer agrees to tolerate a fixed number of false positives per image — DeepLesion reports sensitivity at 5 FP/image.
- **Consequence:** At 5 FP/image sensitivity reaches 1.0, but at a stricter 1 FP/image it falls to 0.5. The headline number is only meaningful with its FP budget.

Two detectors against the same lesions. A reaches full sensitivity (recall 1.0) but pays in false marks (precision 0.40); B keeps every mark true (precision 1.0) but misses a quarter of the lesions (recall 0.75). Recall favors A; precision and F1 favor B — the same precision-vs-recall fork, now at the lesion level. The fairest read fixes a false-positive budget first, then compares sensitivity at it.

**Reference:** Yan K, Wang X, Lu L, Summers RM. DeepLesion: automated mining of large-scale lesion annotations and universal lesion detection with deep learning. Journal of Medical Imaging. 2018.

### CAMELYON16: 영상당 FP에 대한 전이 검출 / CAMELYON16: metastasis detection vs FP/image

<a id="scenario-detection-camelyon16-metastasis-fp-per-image"></a>

- **Stable ID:** `scenario-detection-camelyon16-metastasis-fp-per-image`
- **Task:** `detection`

#### 한국어

- **Situation:** 한 검출기가 전체 슬라이드 영상에서 림프절 전이의 위치를 짚어냅니다. 큰 전이 병소는 확신 있게 검출되지만, 작은 병소는 애매하고, 양성 모방 병변이 산발적인 거짓양성을 만들어냅니다.
- **Modality:** 전체 슬라이드 조직병리
- **At stake:** 병변 단위 검출 민감도를, 병리의가 검토해야 할 슬라이드당 평균 거짓양성 개수와 견주어 따집니다.
- **Consequence:** 민감도는 영상당 1 FP에서 약 0.75이고, 작은 전이는 영상당 FP를 더 높여 받아들여야 비로소 1.0에 도달합니다. CAMELYON16의 FROC 평가가 바로 이렇게 이뤄집니다.

같은 슬라이드를 보는 두 검출기입니다. A는 모든 전이를 표시하지만(재현율 1.0) 이미지마다 거짓 표시가 따라오고(정밀도 0.44), B는 정밀하지만(정밀도 1.0) 4분의 1을 놓칩니다(재현율 0.75). 재현율은 A를, 정밀도와 F1은 B를 가리킵니다. 전체 슬라이드에서는 병리의가 견딜 수 있는 이미지당 거짓양성 부담에 따라 선택이 갈리니, 그 예산을 먼저 정한 뒤에 비교하세요.

**Reference:** Ehteshami Bejnordi B, et al. Diagnostic assessment of deep learning algorithms for detection of lymph node metastases in women with breast cancer (CAMELYON16). JAMA. 2017.

#### English

- **Situation:** A detector localizes lymph-node metastases in whole-slide images. Large metastatic foci are detected confidently; a small one is borderline, and benign mimics generate scattered false positives.
- **Modality:** Whole-slide histopathology
- **At stake:** Lesion-level detection sensitivity weighed against the average number of false positives per slide a pathologist must review.
- **Consequence:** Sensitivity is about 0.75 at 1 FP/image and only reaches 1.0 once the small metastasis is admitted at a higher FP/image, mirroring the CAMELYON16 FROC evaluation.

Two detectors on the same slides. A flags every metastasis (recall 1.0) but with false marks per image (precision 0.44); B is precise (precision 1.0) but misses a quarter (recall 0.75). Recall favors A; precision and F1 favor B. On whole-slide images the choice hangs on the per-image false-positive load a pathologist will tolerate — fix that budget before picking one.

**Reference:** Ehteshami Bejnordi B, et al. Diagnostic assessment of deep learning algorithms for detection of lymph node metastases in women with breast cancer (CAMELYON16). JAMA. 2017.

# LLM 리포트 생성 / LLM — Report Generation

<a id="topic-report-generation"></a>

**Stable ID:** `topic-report-generation`

### 한국어 개요

Report generation 평가는 문장이 reference와 얼마나 비슷한지보다, finding·negation·laterality·temporal change가 임상적으로 맞는지를 먼저 봐야 합니다. BLEU/ROUGE/METEOR는 기존 연구 비교에는 유용하지만, pneumothorax 부정이 뒤집히거나 좌우가 바뀌는 오류를 안전하게 잡지 못합니다. 그래서 clinical report generation은 lexical overlap, embedding similarity, clinical concept/graph, LLM evaluator, human acceptance를 함께 읽어야 합니다.

### English overview

Clinical report generation is not just image captioning with medical words. A report can look close to the reference while flipping negation, laterality, severity, or temporal change. This topic compares lexical overlap, embedding similarity, concept/graph metrics, LLM evaluators, and human acceptance so the failure mode each metric misses stays visible.

## BLEU / BLEU

<a id="metric-report-generation-bleu"></a>

- **Stable ID:** `metric-report-generation-bleu`
- **Aliases:** bleu, BLEU
- **Task:** `report-generation`

### Formula

```math
\mathrm{BLEU}\text{-}1=\frac{\mathrm{matched\ candidate\ unigrams}}{\mathrm{candidate\ unigrams}}
```

### 한국어

BLEU는 candidate 쪽 n-gram precision을 봅니다. 생성 report 안의 단어가 reference에도 얼마나 등장하는지를 묻는 지표입니다.

#### 특징

- 기존 report generation 논문과 비교할 때 유용합니다.
- 싸고 deterministic하며 재현하기 쉽습니다.
- candidate가 reference wording을 얼마나 재사용했는지 직관적으로 보여줍니다.

#### 주의점

- 질병 단어를 재사용하면 negation이 뒤집혀도 높게 남을 수 있습니다.
- brevity penalty와 n-gram 설정에 따라 최종 BLEU variant가 달라집니다.
- pneumothorax가 present인지 absent인지는 이해하지 못합니다.

#### 함께 보는 지표

BLEU는 assertion-aware row와 error-category row와 같이 읽어야 합니다.

### English

BLEU observes candidate-side n-gram precision. In report generation it answers: how many words in the generated report also appear in the reference?

#### Features

- Useful for legacy comparison with prior report generation papers.
- Cheap, deterministic, and easy to reproduce.
- Makes reference-word reuse very visible.

#### Caveats

- Precision can stay high when the candidate reuses disease words but flips negation.
- Brevity and n-gram settings change the final BLEU variant.
- It does not know whether pneumothorax is present or absent.

#### Complements

Pair BLEU with assertion-aware and error-category rows.

## ROUGE-L / ROUGE-L

<a id="metric-report-generation-rouge-l"></a>

- **Stable ID:** `metric-report-generation-rouge-l`
- **Aliases:** rouge-l, ROUGE-L
- **Task:** `report-generation`

### Formula

```math
\mathrm{ROUGE}\text{-}L=\frac{\mathrm{LCS}(R,C)}{|R|}
```

### 한국어

ROUGE-L은 longest common subsequence를 통해 reference 쪽 recall을 봅니다. reference 표현이 candidate에서 순서를 유지한 채 얼마나 회수됐는지를 묻습니다.

#### 특징

- reference 내용 누락을 보고 싶을 때 직관적입니다.
- 단순 bag-of-words보다 단어 순서를 더 드러냅니다.
- reference recall로 설명하기 쉽습니다.

#### 주의점

- 임상적으로 틀린 report도 reference 단어를 많이 회수할 수 있습니다.
- clinical content가 같아도 paraphrase는 낮게 나올 수 있습니다.
- laterality와 temporal direction도 여전히 token으로만 봅니다.

#### 함께 보는 지표

ROUGE-L은 entity row와 temporal row와 같이 읽어야 합니다.

### English

ROUGE-L observes reference-side recall through the longest common subsequence. It asks how much of the reference wording was recovered, in order.

#### Features

- Useful when omission of reference content is the main concern.
- Keeps word order more visible than bag-of-word overlap.
- Easy to explain as reference recall.

#### Caveats

- A clinically wrong report can recall many reference words.
- Paraphrases can be penalized even when the clinical content is preserved.
- Laterality and temporal direction are still just tokens.

#### Complements

Pair ROUGE-L with entity and temporal rows.

## METEOR / METEOR

<a id="metric-report-generation-meteor"></a>

- **Stable ID:** `metric-report-generation-meteor`
- **Aliases:** meteor, METEOR
- **Task:** `report-generation`

### Formula

```math
\mathrm{METEOR}\approx F_{mean}(P,R)\,(1-\mathrm{penalty})
```

### 한국어

METEOR은 unigram precision/recall을 함께 보고 stemming 또는 synonym matching, fragmentation penalty를 반영합니다. BLEU보다 표현 변화에 조금 더 관대합니다.

#### 특징

- fluid와 effusion 같은 단순 동의어를 연결할 수 있습니다.
- candidate precision과 reference recall을 같이 봅니다.
- 순수 n-gram precision보다 paraphrase에 관대합니다.

#### 주의점

- synonym matching은 clinical reasoning이 아닙니다.
- assertion swap과 wrong-side finding은 여전히 놓칠 수 있습니다.
- Playground는 full METEOR가 아니라 작은 synonym proxy를 씁니다.

#### 함께 보는 지표

METEOR은 clinical concept metric과 graph metric과 같이 읽어야 합니다.

### English

METEOR observes unigram precision and recall, with stemming or synonym matching and a fragmentation penalty. It is more forgiving than BLEU when wording changes.

#### Features

- Can connect simple synonyms such as fluid and effusion.
- Balances candidate precision and reference recall.
- More paraphrase-aware than raw n-gram precision.

#### Caveats

- Synonym matching is not clinical reasoning.
- It can still miss assertion swaps and wrong-side findings.
- The static Playground uses a small synonym proxy rather than full METEOR.

#### Complements

Pair METEOR with clinical concept and graph metrics.

## BERTScore / BERTScore

<a id="metric-report-generation-bertscore"></a>

- **Stable ID:** `metric-report-generation-bertscore`
- **Aliases:** bertscore, BERTSCORE, BERTScore
- **Task:** `report-generation`

### Formula

```math
\mathrm{F}_{BERT}=\frac{2P_{BERT}R_{BERT}}{P_{BERT}+R_{BERT}}
```

### 한국어

BERTScore는 contextual token similarity를 봅니다. 정확히 같은 단어가 아니어도 candidate token을 가장 가까운 reference token과 비교합니다.

#### 특징

- 순수 n-gram overlap보다 paraphrase에 더 관대합니다.
- exact string 대신 contextual embedding을 씁니다.
- 표현은 달라도 의미가 가까운 문장을 설명하기 좋습니다.

#### 주의점

- 모든 token을 보므로 임상적으로 덜 중요한 표현에 끌릴 수 있습니다.
- entity/assertion swap을 항상 안전하게 잡지는 못합니다.
- 높은 similarity score가 radiologist acceptance를 의미하지는 않습니다.

#### 함께 보는 지표

BERTScore는 RaTEscore 또는 RadGraph F1과 같이 읽어야 합니다.

### English

BERTScore observes contextual token similarity. It compares every candidate token to the most similar reference token instead of requiring exact word overlap.

#### Features

- More tolerant of paraphrase than pure n-gram overlap.
- Uses contextual embeddings rather than exact strings.
- Explains why semantically close wording can score above raw token overlap.

#### Caveats

- All-token similarity can be distracted by clinically irrelevant wording.
- It can still miss entity/assertion swaps.
- A high similarity score is not radiologist acceptance.

#### Complements

Pair BERTScore with RaTEscore or RadGraph F1.

## RaTEscore / RaTEscore

<a id="metric-report-generation-ratescore"></a>

- **Stable ID:** `metric-report-generation-ratescore`
- **Aliases:** ratescore, RATESCORE, RaTEscore
- **Task:** `report-generation`

### Formula

```math
\mathrm{RaTEscore}\approx\mathrm{BERTScore}(\mathrm{medical\ entities})
```

### 한국어

RaTEscore는 radiology entity를 먼저 뽑아 그 entity 중심으로 semantic similarity를 봅니다. clinically relevant entity가 맞게 대응되는지를 묻습니다.

#### 특징

- 모든 단어가 아니라 medical entity에 비교를 집중합니다.
- pneumothorax와 pleural effusion이 바뀌는 PPT 예시를 더 잘 설명합니다.
- 표면 fluency와 clinical entity alignment를 분리해 보여줍니다.

#### 주의점

- entity extractor가 틀리면 metric도 같이 틀립니다.
- assertion과 relation 오류는 별도 check가 필요합니다.
- Playground는 entity/assertion proxy로 이 직관을 보여줍니다.

#### 함께 보는 지표

RaTEscore는 RadGraph F1과 같이 읽어야 합니다.

### English

RaTEscore filters the comparison toward radiology entities before computing semantic similarity. It asks whether the clinically relevant entities line up.

#### Features

- Focuses on medical entities instead of every token.
- Closer to the PPT example where pneumothorax and pleural effusion swap roles.
- Helps separate surface fluency from clinical entity alignment.

#### Caveats

- Entity extraction errors become metric errors.
- Assertion and relation errors still need explicit checks.
- The Playground represents it with an entity/assertion proxy.

#### Complements

Pair RaTEscore with RadGraph F1.

## Temporal F1 / Temporal F1

<a id="metric-report-generation-temporal-f1"></a>

- **Stable ID:** `metric-report-generation-temporal-f1`
- **Aliases:** temporal-f1, TEMPORAL-F1, Temporal F1
- **Task:** `report-generation`

### Formula

```math
\mathrm{TemporalF1}=\frac{2\,TP_{\mathrm{change}}}{2\,TP_{\mathrm{change}}+FP_{\mathrm{change}}+FN_{\mathrm{change}}}
```

### 한국어

Temporal F1은 improved, worsened, stable, new, resolved 같은 변화 label을 봅니다. prior 비교가 있을 때 의미가 생깁니다.

#### 특징

- Temporal F1은 improved, worsened, stable, new, resolved statement를 따로 볼 수 있습니다.
- follow-up CXR report에서 매우 직관적입니다.
- lexical metric이 높게 남는 change-direction 오류를 잡습니다.

#### 주의점

- prior가 없는 single CXR report에서는 signal이 약합니다.
- improved와 decreased 같은 동의 표현 처리가 중요합니다.
- 비시간적 clinical correctness를 평가하지는 않습니다.

#### 함께 보는 지표

Temporal F1은 concept label과 graph metric과 같이 읽어야 합니다.

### English

Temporal F1 observes change labels such as improved, worsened, stable, new, and resolved. It matters only when a prior comparison exists.

#### Features

- Temporal F1 can isolate improved, worsened, stable, new, or resolved statements.
- Very intuitive for follow-up CXR reports.
- Catches clinical direction changes that lexical metrics can leave high.

#### Caveats

- Single-CXR reports without priors may not contain temporal signal.
- Synonym handling matters: improved and decreased should align.
- It does not evaluate non-temporal clinical correctness.

#### Complements

Pair Temporal F1 with concept labels and graph metrics.

## CheXbert F1 / CheXbert F1

<a id="metric-report-generation-chexbert-f1"></a>

- **Stable ID:** `metric-report-generation-chexbert-f1`
- **Aliases:** chexbert-f1, CHEXBERT-F1, CheXbert F1
- **Task:** `report-generation`

### Formula

```math
\mathrm{CheXbertF1}=\frac{2\,TP_{\mathrm{label}}}{2\,TP_{\mathrm{label}}+FP_{\mathrm{label}}+FN_{\mathrm{label}}}
```

### 한국어

CheXbert F1은 reference와 candidate report에서 추출한 고정 CXR finding label set을 비교합니다.

#### 특징

- 핵심 CXR finding이 언급됐는지 직접 비교합니다.
- label presence/absence agreement로 읽기 쉽습니다.
- report-generation benchmark table에서 자주 보입니다.

#### 주의점

- label set이 제한됩니다.
- severity, location, laterality, relation detail이 사라질 수 있습니다.
- labeler 성능이 generator score에 섞입니다.

#### 함께 보는 지표

Location이 중요할 때는 CheXbert F1을 RadGraph F1과 같이 읽어야 합니다.

### English

CheXbert F1 observes a fixed set of chest X-ray finding labels extracted from the reference and candidate reports.

#### Features

- Directly measures whether key CXR findings are mentioned.
- Easy to read as label presence/absence agreement.
- Common in report-generation benchmark tables.

#### Caveats

- The label set is limited.
- Severity, location, laterality, and relation detail can disappear.
- The labeler performance is mixed into the generator score.

#### Complements

Pair CheXbert F1 with RadGraph F1 when location matters.

## SRR-BERT F1 / SRR-BERT F1

<a id="metric-report-generation-srr-bert-f1"></a>

- **Stable ID:** `metric-report-generation-srr-bert-f1`
- **Aliases:** srr-bert-f1, SRR-BERT-F1, SRR-BERT F1
- **Task:** `report-generation`

### Formula

```math
\mathrm{SRR}\text{-}\mathrm{BERTF1}=\frac{2\,TP_{55\ labels}}{2\,TP_{55\ labels}+FP+FN}
```

### 한국어

SRR-BERT F1은 CheXbert보다 넓은 CXR label vocabulary를 봅니다. 이 Playground proxy에서는 단순 side/change attribute에도 반응하게 해 coarse finding label보다 더 세밀한 granularity를 보여줍니다.

#### 특징

- 14-label setup보다 더 넓은 label coverage를 제공합니다.
- reference와 candidate의 extracted label 및 단순 attribute를 비교하므로 직관적입니다.
- benchmark label granularity가 더 필요할 때 유용합니다.

#### 주의점

- 여전히 label-vocabulary metric입니다.
- level mismatch, severity, location, relation error가 남을 수 있습니다.
- extractor 오류를 그대로 물려받습니다.

#### 함께 보는 지표

SRR-BERT F1은 graph metric과 error-category metric과 같이 읽어야 합니다.

### English

SRR-BERT F1 observes a broader CXR label vocabulary than CheXbert. In this Playground proxy, it also reacts to simple side and change attributes so its granularity differs from coarse finding labels.

#### Features

- Broader label coverage than a 14-label setup.
- Still intuitive: compare extracted labels and simple attributes between reference and candidate.
- Useful when benchmark labels need more granularity.

#### Caveats

- It is still a label-vocabulary metric.
- Level mismatch, severity, location, and relation errors can remain hidden.
- The extractor's errors are inherited by the metric.

#### Complements

Pair SRR-BERT F1 with graph and error-category metrics.

## RadGraph F1 / RadGraph F1

<a id="metric-report-generation-graph-f1"></a>

- **Stable ID:** `metric-report-generation-graph-f1`
- **Aliases:** graph-f1, GRAPH-F1, RadGraph F1
- **Task:** `report-generation`

### Formula

```math
\mathrm{GraphF1} = \frac{2\,TP_{\mathrm{entity,relation}}}{2\,TP_{\mathrm{entity,relation}} + FP_{\mathrm{entity,relation}} + FN_{\mathrm{entity,relation}}}
```

### 한국어

이 metric family는 entity-relation pair를 보기 때문에 finding이 wrong assertion, wrong side, wrong anatomical site에 연결될 때 반응합니다.

#### 특징

- label-only metric보다 negation과 location error에 더 맞춰져 있습니다.
- lexical overlap에 숨어 있는 relation mistake를 드러낼 수 있습니다.
- fluent prose보다 entity structure가 중요할 때 유용합니다.

#### 주의점

- relation extractor가 틀리면 score도 같이 틀립니다.
- 동의어와 severity granularity는 여전히 취약할 수 있습니다.
- Graph F1도 clinical acceptability의 proxy입니다.

#### 함께 보는 지표

RadGraph F1은 GREEN 또는 CRIMSON 스타일 error category와 같이 읽어야 합니다.

### English

This metric family observes entity-relation pairs, so it reacts when a finding is linked to the wrong assertion, side, or anatomical site. RadGraph-style metrics compare extracted entities and relations.

#### Features

- Better aligned with negation and location errors than label-only metrics.
- Can expose relation mistakes hidden by lexical overlap.
- Useful when entity structure matters more than fluent prose.

#### Caveats

- Relation extraction errors propagate into the score.
- Synonyms and severity granularity may still be brittle.
- Graph F1 is still a proxy for clinical acceptability.

#### Complements

Pair RadGraph F1 with GREEN or CRIMSON style error categories.

## GREEN / GREEN

<a id="metric-report-generation-green"></a>

- **Stable ID:** `metric-report-generation-green`
- **Aliases:** green, GREEN
- **Task:** `report-generation`

### Formula

```math
\mathrm{ErrorScore} = \sum_i w_i\,\mathbf{1}[\mathrm{error}_i]
```

### 한국어

GREEN은 false finding, omission, location error, severity error, 없는 comparison/change, comparison/change 누락 같은 clinical error category를 봅니다.

#### 특징

- 임상적으로 의미 있는 error category를 표현할 수 있습니다.
- matched finding과 significant error를 한 notation에서 보여줍니다.
- reviewer-facing qualitative error analysis에 유용합니다.

#### 주의점

- prompt, model version, calibration, local deployment 조건에 따라 재현성이 흔들립니다.
- LLM judge는 training data의 blind spot을 물려받을 수 있습니다.
- static dashboard에서는 precomputed example만 보여주고 live LLM judge는 돌리지 않습니다.

#### 함께 보는 지표

GREEN은 patient context가 severity를 바꾸는 경우 CRIMSON과 같이 읽어야 합니다.

### English

GREEN observes clinical error categories: false finding, omission, location error, severity error, unsupported comparison/change, and missing comparison/change.

#### Features

- Can express clinically meaningful error categories.
- Shows matched findings and significant errors in one notation.
- Useful for reviewer-facing qualitative error analysis.

#### Caveats

- Prompt, model version, calibration, and local deployment details affect reproducibility.
- LLM judges can inherit blind spots from their training data.
- For this static dashboard, show precomputed examples only.

#### Complements

Pair GREEN with CRIMSON when patient context changes severity.

## CRIMSON / CRIMSON

<a id="metric-report-generation-crimson"></a>

- **Stable ID:** `metric-report-generation-crimson`
- **Aliases:** crimson, CRIMSON
- **Task:** `report-generation`

### Formula

```math
\mathrm{CRIMSON}=f(\mathrm{error},\mathrm{context},\mathrm{severity})
```

### 한국어

CRIMSON은 error category에 patient context와 severity weighting을 붙여 봅니다. 단순 match count보다 patient-safety relevance를 보려는 LLM-as-a-judge 계열입니다.

#### 특징

- indication, age, sex, guideline 같은 patient context를 입력으로 사용할 수 있습니다.
- negligible finding은 낮게 보고 significant error는 더 크게 볼 수 있습니다.
- diagnosis accuracy, context fit, patient safety 축으로 평가를 구성합니다.

#### 주의점

- judge model, prompt, local calibration에 의존합니다.
- deterministic label metric보다 재현하기 어렵습니다.
- static dashboard는 구조만 보여주고 live LLM judge는 돌리지 않습니다.

#### 함께 보는 지표

CRIMSON은 deterministic automatic metric과 reader study와 같이 읽어야 합니다.

### English

CRIMSON observes error categories with patient context and severity weighting. It is an LLM-as-a-judge family aimed at safety relevance rather than raw match count.

#### Features

- Uses patient context such as indication, age, sex, and guideline cues.
- Can downweight negligible findings and emphasize significant errors.
- Frames evaluation around diagnosis accuracy, context fit, and patient safety.

#### Caveats

- Depends on the judging model, prompt, and local calibration.
- Harder to reproduce than deterministic label metrics.
- The static dashboard shows the structure, not a live LLM judge.

#### Complements

Pair CRIMSON with deterministic automatic metrics and reader studies.

## Related learned evaluators / Related learned evaluators

<a id="metric-report-generation-llm-evaluator-landscape"></a>

- **Stable ID:** `metric-report-generation-llm-evaluator-landscape`
- **Aliases:** llm-evaluator-landscape, LLM-EVALUATOR-LANDSCAPE, Related learned evaluators
- **Task:** `report-generation`

### 한국어

VERT, ReFINE, RadOT-Eval은 learned/LLM evaluator landscape에 속합니다. 단순 token overlap보다 model-based judgment, refinement signal, radiology-specific evaluation prompt로 report quality를 보려는 계열입니다.

#### 특징

- GREEN과 CRIMSON 밖의 evaluator family를 보여주되, paper-specific evaluator마다 live dashboard metric을 만들지는 않습니다.
- factuality, refinement quality, radiology-specific error pattern을 learned judgment로 보고 싶은 연구에서 유용합니다.
- deterministic proxy row와 model, prompt, rubric, calibration에 의존하는 evaluator family를 분리해 읽게 해줍니다.

#### 주의점

- 여기서는 live LLM judge가 아니라 static dashboard의 related evaluator coverage로만 연결합니다.
- evaluator model, prompt, rubric, data domain, deployment detail에 따라 score가 달라질 수 있습니다.
- endpoint evidence처럼 해석하려면 automatic metric context와 reader-facing evidence가 같이 필요합니다.

#### 함께 보는 지표

VERT, ReFINE, RadOT-Eval은 standalone verdict가 아니라 GREEN, CRIMSON, Clinical Acceptance 옆에서 읽어야 합니다.

### English

VERT, ReFINE, and RadOT-Eval sit in the learned/LLM evaluator landscape: they score report quality through model-based judgments, refinement signals, or radiology-oriented evaluation prompts rather than simple token overlap.

#### Features

- Makes the family beyond GREEN and CRIMSON visible without turning every paper-specific evaluator into a live dashboard metric.
- Useful when a study needs learned judgments for factuality, refinement quality, or radiology-specific error patterns.
- Helps separate deterministic proxy rows from evaluator families that depend on model, prompt, rubric, or calibration choices.

#### Caveats

- These are not live static-dashboard judges here; the app links them as related evaluator coverage only.
- Scores can shift with the evaluator model, prompt, rubric, data domain, and deployment details.
- They still need automatic metric context and reader-facing evidence before being treated as endpoint support.

#### Complements

Read VERT, ReFINE, and RadOT-Eval next to GREEN, CRIMSON, and Clinical Acceptance instead of as standalone verdicts.

## Clinical Acceptance / Clinical Acceptance

<a id="metric-report-generation-clinical-acceptance"></a>

- **Stable ID:** `metric-report-generation-clinical-acceptance`
- **Aliases:** clinical-acceptance, CLINICAL-ACCEPTANCE, Clinical Acceptance
- **Task:** `report-generation`

### 한국어

이 endpoint는 radiologist workflow decision을 보기 때문에 AI draft가 editing time, acceptability, significant-error burden을 바꿀 때 반응합니다.

#### 특징

- report가 실제 reading workflow에서 받아들여질 수 있는지 포착합니다.
- editing time, blinded reader preference, significant versus insignificant error를 포함할 수 있습니다.
- metric score를 patient-safety relevance와 연결합니다.

#### 주의점

- 자동 metric보다 비싸고 느립니다.
- reader 수, case mix, blinding, adjudication 설계가 결론에 큰 영향을 줍니다.
- human acceptance는 자동 benchmark reporting을 대체하지 않습니다.

#### 함께 보는 지표

Acceptance study는 자동 metric이 failure mode를 보여준 뒤 endpoint evidence로 써야 합니다.

### English

This endpoint observes radiologist workflow decisions, so it reacts when an AI draft changes editing time, acceptability, or significant-error burden. Clinical acceptance asks whether radiologists can actually use the generated report in context.

#### Features

- Captures whether the report is acceptable in a real reading workflow.
- Can include editing time, blinded reader preference, and significant versus insignificant errors.
- Connects metric scores to patient-safety relevance.

#### Caveats

- Expensive and slower than automatic metrics.
- Study design matters: reader count, case mix, blinding, ICU/exclusion criteria, and adjudication affect conclusions.
- Human acceptance does not replace automatic benchmark reporting.

#### Complements

Use acceptance studies as endpoint evidence after automatic metrics reveal failure modes.

## 지표 보완 관계 / Metric relationships

### 한국어

Report metric은 token, entity, label, relation, error category, workflow decision처럼 서로 다른 단위를 보기 때문에 같이 읽어야 합니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 문장이 비슷해도 negation, laterality, temporal direction이 뒤집힐 수 있습니다. | BLEU · ROUGE · METEOR | Assertion F1, Laterality F1, Temporal F1, RadGraph F1, GREEN · CRIMSON |
| label이 맞아도 wrong side, wrong location, wrong relation이 숨을 수 있습니다. | CheXbert F1 · SRR-BERT F1 | RadGraph F1과 LLM evaluator error category |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Engineering report-generation paper | CXR report generation | BLEU/ROUGE/METEOR + CheXbert F1 + RadGraph F1 + GREEN | 기존 연구 비교 가능성과 clinical content/error category를 같이 확보 |
| Clinical reader study | Draft report acceptance | Automatic metrics + blinded radiologist acceptance/editing-time study | workflow endpoint와 patient-safety relevance 확인 |

### English

Report metrics complement one another because each family observes a different unit: tokens, entities, labels, relations, error categories, or workflow decisions.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Negation, laterality, and temporal direction can flip while wording stays similar. | BLEU · ROUGE · METEOR | Assertion F1, Laterality F1, Temporal F1, RadGraph F1, GREEN · CRIMSON |
| Label matches can hide wrong side, location, or relation. | CheXbert F1 · SRR-BERT F1 | RadGraph F1 and LLM evaluator error categories |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Engineering report-generation paper | CXR report generation | BLEU/ROUGE/METEOR + CheXbert F1 + RadGraph F1 + GREEN | Legacy comparability plus clinical content and error categories |
| Clinical reader study | Draft report acceptance | Automatic metrics + blinded radiologist acceptance/editing-time study | Workflow endpoint and patient-safety relevance |

## 임상 시나리오 / Clinical scenarios

### Negation hallucination: 익숙한 단어, 위험한 assertion / Negation hallucination: familiar words, unsafe assertion

<a id="scenario-report-generation-negation-hallucination"></a>

- **Stable ID:** `scenario-report-generation-negation-hallucination`
- **Task:** `report-generation`

#### 한국어

- **Situation:** 일상적인 CXR report generation
- **Modality:** Chest X-ray report
- **At stake:** pneumothorax나 pleural effusion hallucination은 불필요한 urgent follow-up을 만들 수 있습니다.
- **Consequence:** 단어가 비슷해도 false finding이 숨어 있을 수 있습니다.

Candidate B는 reference 단어를 더 많이 재사용하지만 absent finding을 present finding으로 뒤집습니다. Lexical overlap은 B를 앞세울 수 있고 assertion-aware row는 A를 앞세웁니다.

**Reference:** PPTX slides 7-9: NLG metric failure example.

#### English

- **Situation:** Routine CXR report generation
- **Modality:** Chest X-ray report
- **At stake:** Hallucinating pneumothorax or pleural effusion can trigger urgent follow-up.
- **Consequence:** Lexical similarity can hide a false finding.

Candidate B reuses more reference terms, but flips absent findings into present findings. Lexical overlap can lead B while assertion-aware rows lead A.

**Reference:** PPTX slides 7-9: NLG metric failure example.

### Laterality swap: 문장 틀은 같고 방향은 반대 / Laterality swap: same phrase, wrong side

<a id="scenario-report-generation-laterality-swap"></a>

- **Stable ID:** `scenario-report-generation-laterality-swap`
- **Task:** `report-generation`

#### 한국어

- **Situation:** CXR impression에서 pneumonia 위치를 생성하는 상황
- **Modality:** Chest X-ray report
- **At stake:** wrong-side localization은 follow-up과 임상 커뮤니케이션을 바꿉니다.
- **Consequence:** 높은 word overlap이 실제 병변 방향 오류를 가릴 수 있습니다.

Candidate B는 phrase template을 유지하지만 right를 left로 바꿉니다. Lexical overlap이 비슷해도 laterality-aware row는 A를 앞세워야 합니다.

**Reference:** PPTX slide 9: laterality failure example.

#### English

- **Situation:** Pneumonia location in a generated CXR impression
- **Modality:** Chest X-ray report
- **At stake:** Wrong-side localization changes follow-up and communication.
- **Consequence:** High word overlap can still point clinicians to the wrong side.

Candidate B keeps the phrase template but changes right to left. Laterality-aware rows lead A even when lexical overlap is close.

**Reference:** PPTX slide 9: laterality failure example.

### Temporal direction: improved와 worsened / Temporal direction: improved versus worsened

<a id="scenario-report-generation-temporal-direction"></a>

- **Stable ID:** `scenario-report-generation-temporal-direction`
- **Task:** `report-generation`

#### 한국어

- **Situation:** 치료 후 follow-up CXR
- **Modality:** Serial chest X-ray report
- **At stake:** improved와 worsened는 치료 urgency를 반대로 만듭니다.
- **Consequence:** temporal direction error는 report의 clinical message를 뒤집습니다.

Candidate B는 comparison 구조를 반복하지만 improved를 worsened로 뒤집습니다. Temporal F1은 A를 앞세우고 Lexical overlap은 B에 높게 남을 수 있습니다.

**Reference:** PPTX slide 11: Temporal F1.

#### English

- **Situation:** Follow-up CXR after treatment
- **Modality:** Serial chest X-ray report
- **At stake:** Improved versus worsened changes treatment urgency.
- **Consequence:** A temporal direction error can invert the clinical message.

Candidate B repeats the comparison structure but reverses improved to worsened. Temporal F1 leads A while lexical overlap remains high for B.

**Reference:** PPTX slide 11: Temporal F1.

### Entity assertion swap: 단어는 맞지만 연결이 틀림 / Entity assertion swap: right vocabulary, wrong attachment

<a id="scenario-report-generation-entity-assertion-swap"></a>

- **Stable ID:** `scenario-report-generation-entity-assertion-swap`
- **Task:** `report-generation`

#### 한국어

- **Situation:** 두 개의 중요한 entity가 있는 짧은 CXR report
- **Modality:** Chest X-ray report
- **At stake:** pneumothorax와 pleural effusion은 management implication이 다릅니다.
- **Consequence:** entity 단어가 모두 있어도 present/absent 연결이 바뀌면 임상 의미가 달라집니다.

Candidate B는 필요한 vocabulary를 포함하지만 presence와 absence를 잘못된 entity에 붙입니다. Entity/assertion row는 A를 앞세워야 하며, 이 예시는 RaTEscore가 보려는 방향을 보여줍니다.

**Reference:** PPTX slides 15-16: BERTScore vs RaTEscore entity example.

#### English

- **Situation:** Short report with two clinically important entities
- **Modality:** Chest X-ray report
- **At stake:** Pneumothorax and pleural effusion have different management implications.
- **Consequence:** Entity words are present but attached to the wrong assertion.

Candidate B contains the right vocabulary but assigns presence and absence to the wrong entities. Entity/assertion rows lead A.

**Reference:** PPTX slides 15-16: BERTScore vs RaTEscore entity example.

### Paraphrase tolerance: 내용은 같고 표현만 다름 / Paraphrase tolerance: same content, different wording

<a id="scenario-report-generation-paraphrase-tolerance"></a>

- **Stable ID:** `scenario-report-generation-paraphrase-tolerance`
- **Task:** `report-generation`

#### 한국어

- **Situation:** 생성 report가 흔한 radiology synonym을 쓰는 상황
- **Modality:** Chest X-ray report
- **At stake:** 표현 차이가 clinical contradiction처럼 벌점 처리되면 안 됩니다.
- **Consequence:** BLEU/ROUGE는 떨어져도 METEOR-style matching은 더 관대할 수 있습니다.

Candidate A는 effusion을 fluid로, improved를 decreased로 바꿉니다. METEOR-style matching은 순수 lexical row보다 이런 paraphrase에 관대하고, clinical row는 여전히 정렬된 상태로 남습니다.

**Reference:** PPTX slides 3-6: BLEU, ROUGE, METEOR comparison.

#### English

- **Situation:** Generated report uses common radiology synonyms
- **Modality:** Chest X-ray report
- **At stake:** A wording change should not be treated like a clinical contradiction.
- **Consequence:** BLEU/ROUGE can drop while METEOR-style matching stays more forgiving.

Candidate A replaces effusion with fluid and improved with decreased. METEOR-style matching is more tolerant than pure lexical rows, while clinical rows remain aligned.

**Reference:** PPTX slides 3-6: BLEU, ROUGE, METEOR comparison.

### Label granularity: finding은 같지만 attribute가 틀림 / Label granularity: same finding, wrong attributes

<a id="scenario-report-generation-label-granularity"></a>

- **Stable ID:** `scenario-report-generation-label-granularity`
- **Task:** `report-generation`

#### 한국어

- **Situation:** CXR report에서 finding label을 추출하는 상황
- **Modality:** Chest X-ray report
- **At stake:** coarse finding agreement는 wrong side나 wrong change direction을 가릴 수 있습니다.
- **Consequence:** 넓은 label/attribute proxy는 coarse CheXbert-style F1과 분리되어 움직입니다.

Candidate B도 opacity를 언급하므로 coarse finding label은 높게 남을 수 있습니다. 하지만 SRR-BERT-style, temporal, laterality, graph row는 side와 change attribute가 바뀌었기 때문에 움직입니다.

**Reference:** PPTX slides 12-14: CheXbert and SRR-BERT label F1.

#### English

- **Situation:** Finding label extraction for CXR reports
- **Modality:** Chest X-ray report
- **At stake:** Coarse finding agreement can hide wrong side or wrong change direction.
- **Consequence:** A broader label/attribute proxy separates from coarse CheXbert-style F1.

Candidate B still mentions opacity, so a coarse finding label can remain high. SRR-BERT-style, temporal, laterality, and graph rows move because attributes changed.

**Reference:** PPTX slides 12-14: CheXbert and SRR-BERT label F1.

### Error category: reference에 없는 새 finding / Error category: unsupported new finding

<a id="scenario-report-generation-error-category-context"></a>

- **Stable ID:** `scenario-report-generation-error-category-context`
- **Task:** `report-generation`

#### 한국어

- **Situation:** AI-generated impression을 safety review하는 상황
- **Modality:** Chest X-ray report
- **At stake:** candidate-only pneumothorax는 urgent action을 유발할 수 있습니다.
- **Consequence:** error-category row는 fluent wording 보상보다 unsupported finding count를 봅니다.

Candidate B는 reference가 지지하지 않는 new right pneumothorax를 추가합니다. 다른 text overlap이 남아 있어도 GREEN/CRIMSON-style row는 이 unsupported finding 때문에 움직입니다.

**Reference:** PPTX slides 17-19: GREEN and CRIMSON error categories.

#### English

- **Situation:** Safety review of an AI-generated impression
- **Modality:** Chest X-ray report
- **At stake:** A candidate-only pneumothorax can trigger urgent action.
- **Consequence:** Error-category rows count unsupported findings instead of rewarding fluent wording.

Candidate B adds a new right pneumothorax that is not supported by the reference. GREEN/CRIMSON-style rows move even if other text overlaps.

**Reference:** PPTX slides 17-19: GREEN and CRIMSON error categories.

# VLM 영상–텍스트 정렬 / VLM Image–Text Alignment

<a id="topic-vlm"></a>

**Stable ID:** `topic-vlm`

### 한국어 개요

Image–text alignment는 VLM이 영상과 대응 텍스트를 같은 의미 공간에 가깝게 놓는지 묻습니다. 첫 relevant 결과, top-K coverage, 모든 relevant caption, graded relevance, embedding compatibility를 각각 보는 metric은 같은 ranking에서도 서로 다른 선두를 만들 수 있습니다.

### English overview

Image–text alignment asks whether a VLM places an image and its matching text near each other. Retrieval metrics disagree because some observe the first relevant result, some cover every relevant caption, some preserve graded relevance, and CLIPScore observes embedding compatibility without a reference caption.

## Recall@K / Recall@K

<a id="metric-vlm-recall-at-k"></a>

- **Stable ID:** `metric-vlm-recall-at-k`
- **Aliases:** recall-at-k, RECALL-AT-K, Recall@K
- **Task:** `vlm`

### Formula

```math
\mathrm{Recall@K}=\frac{|\mathrm{relevant}\cap\mathrm{topK}|}{|\mathrm{relevant}|}
```

### 한국어

Recall@K는 cutoff K 안에서 relevant item을 얼마나 회수했는지 봅니다. query마다 정답 pair가 하나라면 정답이 top K 안에 든 query의 비율이 됩니다.

#### 특징

- 사용자가 확인할 수 있는 결과 수가 정해진 retrieval workflow에 직접 대응합니다.
- Recall@1, Recall@5, Recall@10처럼 여러 cutoff를 함께 보고하기 쉽습니다.
- cutoff 밖 항목에 보상하지 않고 top-K coverage를 드러냅니다.

#### 주의점

- top K 내부의 순서는 구분하지 않습니다.
- cutoff는 사용 상황과 맞아야 하며 Recall@10만 보면 첫 결과의 위치가 가려질 수 있습니다.
- single-positive와 multi-relevant dataset은 recall convention이 조금 다릅니다.

#### 함께 보는 지표

Recall@K는 첫 적중 위치를 보는 MRR, graded order를 보는 nDCG와 함께 읽으세요.

### English

Recall@K observes how much relevant material appears before cutoff K. With one correct pair per query, it becomes the fraction of queries whose correct pair appears in the top K.

#### Features

- Directly reflects whether a downstream user sees a relevant item within a fixed result budget.
- Easy to report at several cutoffs such as Recall@1, Recall@5, and Recall@10.
- Makes top-K coverage visible without rewarding items below the cutoff.

#### Caveats

- It ignores ordering inside the top K.
- The cutoff must match the use case; Recall@10 can hide a weak first result.
- Single-positive and multi-relevant datasets use slightly different recall conventions.

#### Complements

Pair Recall@K with MRR for first-hit position and nDCG for graded ordering.

## MRR / MRR

<a id="metric-vlm-mrr"></a>

- **Stable ID:** `metric-vlm-mrr`
- **Aliases:** mrr, MRR
- **Task:** `vlm`

### Formula

```math
\mathrm{MRR}=\frac{1}{|Q|}\sum_{q\in Q}\frac{1}{\mathrm{rank}_q^{\mathrm{first\ relevant}}}
```

### 한국어

MRR은 첫 relevant 결과의 위치를 봅니다. 전체 coverage가 같아도 relevant caption 하나가 3위에서 1위로 이동하면 MRR이 변합니다.

#### 특징

- 첫 usable result가 경험을 좌우하는 workflow에 맞습니다.
- 늦은 first hit를 reciprocal rank로 강하게 할인합니다.
- query별 reciprocal rank를 직접 확인하기 쉽습니다.

#### 주의점

- 첫 relevant item 뒤의 나머지 관련 항목은 무시합니다.
- 부분 관련 결과를 relevant로 볼지 정하는 기준이 결과를 좌우합니다.
- tie와 duplicate candidate 처리 규칙을 밝혀야 합니다.

#### 함께 보는 지표

모든 relevant caption의 위치가 중요하면 MRR을 mAP와 함께 보세요.

### English

MRR observes the position of the first relevant result. Moving one relevant caption from rank 3 to rank 1 changes MRR even if total coverage stays fixed.

#### Features

- Matches workflows where the first usable result dominates the experience.
- Strongly discounts late first hits.
- Simple to inspect query by query through reciprocal rank.

#### Caveats

- It ignores every relevant item after the first.
- A partly relevant first result can dominate unless relevance is binarized carefully.
- Ties and duplicate candidates need a declared ranking policy.

#### Complements

Pair MRR with mAP when retrieving all relevant captions matters.

## mAP / mAP

<a id="metric-vlm-map"></a>

- **Stable ID:** `metric-vlm-map`
- **Aliases:** map, MAP, mAP
- **Task:** `vlm`

### Formula

```math
\mathrm{mAP}=\frac{1}{|Q|}\sum_q\frac{1}{R_q}\sum_{k=1}^{N}P_q(k)\,\mathrm{rel}_q(k)
```

### 한국어

mAP는 relevant item이 나타난 각 rank의 precision을 평균한 뒤 query별 AP를 다시 평균합니다. 첫 적중뿐 아니라 모든 relevant item의 배치를 봅니다.

#### 특징

- relevant item을 상위권에 모으는 ranking에 반응합니다.
- ranked list의 모든 binary relevance judgment를 사용합니다.
- 한 번의 early hit와 지속적인 relevant precision을 분리합니다.

#### 주의점

- binary relevance는 usefulness의 정도를 버립니다.
- relevant item 수가 다른 query도 per-query average 뒤에는 같은 비중으로 들어갑니다.
- 불완전한 relevance annotation은 AP를 왜곡할 수 있습니다.

#### 함께 보는 지표

exact와 partially acceptable caption을 다르게 세려면 mAP를 nDCG와 함께 보세요.

### English

mAP averages precision at each relevant rank, then averages AP across queries. It observes the placement of every relevant item rather than only the first one.

#### Features

- Rewards rankings that keep relevant items concentrated near the top.
- Uses every binary relevance judgment in the ranked list.
- Separates a single early hit from sustained precision across relevant results.

#### Caveats

- Binary relevance discards degrees of usefulness.
- Queries with different numbers of relevant items contribute equally after per-query averaging.
- Missing or incomplete relevance annotations can distort AP.

#### Complements

Pair mAP with nDCG when exact and partially acceptable captions should count differently.

## nDCG / nDCG

<a id="metric-vlm-ndcg"></a>

- **Stable ID:** `metric-vlm-ndcg`
- **Aliases:** ndcg, NDCG, nDCG
- **Task:** `vlm`

### Formula

```math
\mathrm{nDCG@K}=\frac{\sum_{i=1}^{K}\frac{2^{rel_i}-1}{\log_2(i+1)}}{\mathrm{IDCG@K}}
```

### 한국어

nDCG는 graded relevance와 rank discount를 함께 봅니다. 같은 rank라면 exact caption이 partially relevant caption보다 더 큰 gain을 냅니다.

#### 특징

- relevant 여부를 하나로 뭉개지 않고 여러 relevance grade를 유지합니다.
- 뒤쪽 결과를 부드럽게 할인합니다.
- ideal ranking으로 정규화해 query 간 0–1 비교가 가능합니다.

#### 주의점

- relevance grade를 어떻게 정의했는지에 따라 결과가 달라집니다.
- gain과 discount 선택은 clinical fact가 아니라 evaluation convention입니다.
- judgment가 sparse하면 ideal ranking도 불확실할 수 있습니다.

#### 함께 보는 지표

nDCG는 graded order를, Recall@K는 retrieval coverage를 보므로 함께 읽으세요.

### English

nDCG observes graded relevance and rank discount. An exact caption at rank 1 contributes more than a partially relevant caption at the same rank.

#### Features

- Preserves multiple relevance grades instead of flattening them to relevant or not relevant.
- Discounts late results smoothly.
- Normalization makes different queries comparable on a 0-to-1 scale.

#### Caveats

- Results depend on how relevance grades are defined.
- Gain and discount choices are conventions rather than clinical facts.
- Sparse judgments can make the ideal ranking uncertain.

#### Complements

Pair nDCG with Recall@K so graded order and retrieval coverage remain separate.

## CLIPScore / CLIPScore

<a id="metric-vlm-clipscore"></a>

- **Stable ID:** `metric-vlm-clipscore`
- **Aliases:** clipscore, CLIPSCORE, CLIPScore
- **Task:** `vlm`

### Formula

```math
\mathrm{CLIPScore}=2.5\,\max(\cos(\mathbf{v}_{image},\mathbf{v}_{text}),0)
```

### 한국어

CLIPScore는 CLIP embedding의 cosine similarity로 image–caption compatibility를 봅니다. reference caption 없이 candidate를 평가할 수 있습니다.

#### 특징

- image와 caption embedding이 있으면 reference-free로 계산할 수 있습니다.
- text-to-text overlap이 아니라 cross-modal compatibility에 반응합니다.
- 생성 caption을 직접 평가할 때 retrieval metric과 함께 볼 수 있습니다.

#### 주의점

- encoder, preprocessing, model version도 metric 정의의 일부입니다.
- global embedding similarity는 negation, 작은 object, 세밀한 임상 contradiction을 놓칠 수 있습니다.
- Playground는 teaching vector를 사용하며 CLIP model inference를 실행하지 않습니다.

#### 함께 보는 지표

CLIPScore는 task-specific factuality, visual-dependency ablation, human review와 함께 읽으세요.

### English

CLIPScore observes image–caption compatibility through CLIP embedding cosine similarity. It can score a candidate without a reference caption.

#### Features

- Reference-free once image and caption embeddings exist.
- Responds to cross-modal compatibility rather than only text-to-text overlap.
- Useful beside retrieval metrics when generated captions are evaluated directly.

#### Caveats

- The encoder, preprocessing, and model version are part of the metric.
- Global embedding similarity can miss negation, small objects, and fine-grained clinical contradictions.
- The Playground uses supplied teaching vectors; it does not run a CLIP model.

#### Complements

Pair CLIPScore with task-specific factuality, visual-dependency ablations, and human review.

## 지표 보완 관계 / Metric relationships

### 한국어

Alignment metric은 cutoff coverage, first hit, 모든 binary-relevant rank, graded relevance, embedding compatibility처럼 서로 다른 단위를 봅니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 첫 적중이나 cutoff만 보면 나머지 relevant caption의 순서가 가려집니다. | MRR · Recall@K | mAP · nDCG |
| global embedding compatibility는 negation이나 attribute swap에서도 높게 남을 수 있습니다. | CLIPScore | POPE-style probing, visual-dependency ablation, task-specific factuality check |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Image–text retrieval | matching image 또는 caption ranking | Recall@K + MRR 또는 mAP + nDCG | first hit, coverage, binary precision, graded order |
| Caption compatibility | reference-free image caption evaluation | CLIPScore + factuality check + human review | cross-modal compatibility를 total correctness로 오해하지 않기 |

### English

Alignment metrics observe different units: cutoff coverage, first hit, all binary-relevant ranks, graded relevance, or embedding compatibility.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| A first hit or cutoff can ignore how the remaining relevant captions are ordered. | MRR · Recall@K | mAP · nDCG |
| Global embedding compatibility can stay high across a negation or attribute swap. | CLIPScore | POPE-style probing, visual-dependency ablations, task-specific factuality checks |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Image–text retrieval | Rank matching images or captions | Recall@K + MRR or mAP + nDCG | First hit, coverage, binary precision, and graded order |
| Caption compatibility | Reference-free image caption evaluation | CLIPScore + factuality checks + human review | Cross-modal compatibility without treating it as total correctness |

## 임상 시나리오 / Clinical scenarios

### 첫 usable caption 대 top-K coverage / First usable caption vs top-K coverage

<a id="scenario-vlm-first-hit-vs-coverage"></a>

- **Stable ID:** `scenario-vlm-first-hit-vs-coverage`
- **Task:** `vlm`

#### 한국어

- **Situation:** radiology image query로 이전 caption을 검색하는 상황
- **Modality:** Chest X-ray + report text
- **At stake:** 첫 화면의 결과와 여러 relevant caption의 coverage는 서로 다른 workflow를 지원합니다.
- **Consequence:** 짧은 review queue와 넓은 candidate pool은 다른 ranking을 선택할 수 있습니다.

예측 A는 partially relevant caption을 첫 번째에 두어 Recall@1, MRR, top-1 CLIPScore에서 앞섭니다. 예측 B는 first hit이 늦지만 top 3에 더 많은 relevant caption을 두어 Recall@3, AP, nDCG에서 앞섭니다.

**Reference:** 원본 PPTX slide 3: image–text alignment의 Recall@K, MRR, mAP, nDCG.

#### English

- **Situation:** Retrieving prior captions for a radiology image query
- **Modality:** Chest X-ray + report text
- **At stake:** The first visible result and the coverage of alternative relevant captions support different workflows.
- **Consequence:** A short review queue and a broader candidate pool can select different rankings.

Prediction A puts a partly relevant caption first, so Recall@1, MRR, and top-1 CLIPScore lead on A. Prediction B delays its first hit but places more relevant captions in the top three, so Recall@3, AP, and nDCG lead on B.

**Reference:** Source PPTX slide 3: Recall@K, MRR, mAP, and nDCG for image–text alignment.

### Embedding similarity 대 negation / Embedding similarity vs negation

<a id="scenario-vlm-similarity-vs-assertion"></a>

- **Stable ID:** `scenario-vlm-similarity-vs-assertion`
- **Task:** `vlm`

#### 한국어

- **Situation:** 기흉이 없는 CXR의 caption을 ranking하는 상황
- **Modality:** Chest X-ray + generated caption
- **At stake:** 대부분의 concept token이 같아도 assertion은 반대로 바뀔 수 있습니다.
- **Consequence:** embedding compatibility와 relevance judgment가 반대 방향으로 움직일 수 있습니다.

예측 A는 negation이 뒤집힌 caption을 첫 번째에 두어 illustrative top-1 CLIPScore에서 앞섭니다. 예측 B는 assertion이 정렬된 caption을 앞에 두어 relevance-based row에서 앞섭니다.

**Reference:** 원본 PPTX slides 3, 6; CLIPScore: Hessel et al., EMNLP 2021.

#### English

- **Situation:** Ranking captions for a chest X-ray with no pneumothorax
- **Modality:** Chest X-ray + generated caption
- **At stake:** A caption can share nearly every concept token while reversing the assertion.
- **Consequence:** Embedding compatibility and relevance judgments can move in opposite directions.

Prediction A ranks the negation-flipped caption first and leads on the illustrative top-1 CLIPScore. Prediction B places assertion-aligned captions first and leads on the relevance-based rows.

**Reference:** Source PPTX slides 3 and 6; CLIPScore: Hessel et al., EMNLP 2021.

### 정확한 top-1 대 여러 acceptable caption / Exact top-1 vs several acceptable captions

<a id="scenario-vlm-exact-vs-many-relevant"></a>

- **Stable ID:** `scenario-vlm-exact-vs-many-relevant`
- **Task:** `vlm`

#### 한국어

- **Situation:** 하나의 report image에 여러 paraphrase가 허용되는 상황
- **Modality:** Serial chest X-ray + report text
- **At stake:** exact caption 하나와 clinically aligned paraphrase 여러 개가 모두 유용할 수 있습니다.
- **Consequence:** top-1 similarity와 relevant-item coverage가 서로 다른 ranking behavior를 강조합니다.

예측 A는 exact caption을 첫 번째에 두어 top-1 CLIPScore에서 앞섭니다. 예측 B는 relevant paraphrase를 상위권에 모아 Recall@3, AP, nDCG에서 앞섭니다.

**Reference:** 원본 PPTX slide 3: mAP와 nDCG로 보는 multi-relevant ranking quality.

#### English

- **Situation:** A report image supports several acceptable paraphrases
- **Modality:** Serial chest X-ray + report text
- **At stake:** One exact caption and several clinically aligned paraphrases may all be useful retrieval results.
- **Consequence:** Top-1 similarity and relevant-item coverage emphasize different ranking behavior.

Prediction A places the exact caption first and leads on top-1 CLIPScore. Prediction B groups more relevant paraphrases near the top and leads on Recall@3, AP, and nDCG.

**Reference:** Source PPTX slide 3: multi-relevant ranking quality with mAP and nDCG.

# 영상 합성 / Image Synthesis

<a id="topic-synthesis"></a>

**Stable ID:** `topic-synthesis`

### 한국어 개요

Image synthesis metric은 실제 이미지와 생성 이미지를 특징 공간으로 옮긴 뒤 두 분포를 비교합니다. FID와 KID는 전역 분포 차이를 요약하고, Generative Precision과 Generative Recall은 sample fidelity와 coverage를 분리합니다. 아래 2차원 특징은 통계를 직접 살펴보기 위한 교육용 표현이며, 임상 benchmark에서는 실제 encoder·전처리·표본 수·지지집합 규칙을 함께 명시해야 합니다.

### English overview

Image synthesis metrics compare distributions of real and generated images after mapping them into a feature space. FID and KID summarize global distribution separation, while Generative Precision and Generative Recall separate sample fidelity from coverage. The 2D features below make the statistics inspectable; a clinical benchmark must name the actual encoder, preprocessing, sample size, and support rule.

## FID — Fréchet Inception Distance / FID — Fréchet Inception Distance

<a id="metric-synthesis-fid"></a>

- **Stable ID:** `metric-synthesis-fid`
- **Aliases:** fid, FID, FID — Fréchet Inception Distance
- **Task:** `synthesis`

### Formula

```math
\begin{aligned}\mathrm{FID}&=\lVert\mu_r-\mu_g\rVert_2^2+\mathrm{Tr}(\Sigma_r+\Sigma_g\\&\quad-2(\Sigma_r\Sigma_g)^{1/2})\end{aligned}
```

### 한국어

FID는 실제 특징과 생성 특징에 각각 하나의 Gaussian을 적합하고 평균과 공분산의 차이를 비교합니다.

#### 특징

- 특징 평균의 이동과 공분산 변화에 반응합니다.
- 각 sample cloud를 1·2차 moment로 압축해 큰 cohort를 간결하게 요약합니다.

#### 주의점

- 서로 다른 multimodal 분포가 비슷한 평균과 공분산을 가질 수 있습니다.
- 추정치는 표본 수에 의존하며 scale은 encoder와 전처리에 묶여 있습니다.
- 일반적인 Inception encoder는 모든 의료영상 소견을 표현하도록 학습된 것이 아닙니다.

#### 함께 보는 지표

소표본 estimator를 볼 때 KID를, fidelity와 coverage를 나눌 때 Generative Precision/Recall을 함께 봅니다.

### English

FID fits one Gaussian to real features and one to generated features, then compares their means and covariances.

#### Features

- Responds to a shift in the feature mean and to a change in covariance.
- Compresses each sample cloud into first and second moments, which makes large cohorts easy to summarize.

#### Caveats

- Different multimodal distributions can share similar means and covariances.
- The estimate is sample-size dependent, and its scale is tied to the chosen encoder and preprocessing.
- The usual Inception encoder was not trained to represent every medical imaging finding.

#### Complements

Pair with KID for an unbiased finite-sample estimator and with Generative Precision/Recall to separate fidelity from coverage.

## KID — Kernel Inception Distance / KID — Kernel Inception Distance

<a id="metric-synthesis-kid"></a>

- **Stable ID:** `metric-synthesis-kid`
- **Aliases:** kid, KID, KID — Kernel Inception Distance
- **Task:** `synthesis`

### Formula

```math
\begin{aligned}\widehat{\mathrm{KID}}&=\frac{1}{m(m-1)}\sum_{i\ne j}k(x_i,x_j)\\&\quad+\frac{1}{n(n-1)}\sum_{i\ne j}k(y_i,y_j)\\&\quad-\frac{2}{mn}\sum_{i,j}k(x_i,y_j)\end{aligned}
```

### 한국어

KID는 이미지 특징에 보통 3차 polynomial kernel을 적용하는 unbiased squared maximum mean discrepancy 추정치입니다.

#### 특징

- 집합 내부와 두 집합 사이의 모든 pairwise kernel similarity를 사용합니다.
- unbiased estimator이므로 유한 표본에서 값이 약간 음수가 될 수 있습니다.

#### 주의점

- 음수 추정치는 표본 변동이며 모집단 거리가 음수라는 뜻이 아닙니다.
- kernel·encoder·전처리·표본 수를 값과 함께 보고해야 합니다.
- 하나의 scalar discrepancy만으로는 어떤 mode나 소견이 빠졌는지 알 수 없습니다.

#### 함께 보는 지표

FID와 estimator 차이를 비교하고, 특징 공간 plot 또는 Generative Recall로 누락 mode를 확인합니다.

### English

KID is an unbiased squared maximum mean discrepancy estimate, commonly using a degree-three polynomial kernel on image features.

#### Features

- Uses all pairwise within-set and cross-set kernel similarities.
- Its unbiased estimator remains interpretable for finite samples and can be slightly negative.

#### Caveats

- A negative estimate is sampling variation, not a negative population distance.
- Kernel, encoder, preprocessing, and sample count must be reported together with the value.
- A scalar discrepancy still does not reveal which modes or findings are missing.

#### Complements

Pair with FID to compare estimator behavior and with a feature-space plot or Generative Recall to inspect missing modes.

## Generative Precision / Generative Precision

<a id="metric-synthesis-generative-precision"></a>

- **Stable ID:** `metric-synthesis-generative-precision`
- **Aliases:** generative-precision, GENERATIVE-PRECISION, Generative Precision
- **Task:** `synthesis`

### Formula

```math
\mathrm{Precision}=\frac{1}{|G|}\sum_{g\in G}\mathbf{1}[g\in\widehat{\mathcal M}_R]
```

### 한국어

Generative Precision은 생성 특징 중 실제 특징의 이웃 기반 지지집합 안에 놓인 비율을 추정합니다.

#### 특징

- 지지집합 바깥의 생성 sample을 fidelity 측 실패 양상으로 드러냅니다.
- generator가 reference mode 하나에만 머물러도 높은 값을 유지할 수 있습니다.

#### 주의점

- 특징 표현·이웃 규칙·k가 바뀌면 결과도 바뀝니다.
- Precision만으로 희귀 reference mode의 coverage를 확인할 수 없습니다.
- 특징 공간 내부라는 사실은 해부학·병리 소견에 대한 전문가 검토를 대신하지 않습니다.

#### 함께 보는 지표

Generative Recall과 함께 읽습니다. Precision은 생성 sample의 위치를, Recall은 덮인 reference 영역을 묻습니다.

### English

Generative Precision estimates the fraction of generated features that fall inside a neighborhood-based support of the real features.

#### Features

- Makes unsupported generated samples visible as a fidelity-side failure mode.
- Can remain high when a generator stays inside only one reference mode.

#### Caveats

- The result changes with the feature representation, neighborhood rule, and k.
- High precision alone does not establish coverage of rare reference modes.
- Feature-space membership is not a substitute for expert review of anatomy or pathology.

#### Complements

Read with Generative Recall: precision asks where generated samples land; recall asks which reference regions are covered.

## Generative Recall / Generative Recall

<a id="metric-synthesis-generative-recall"></a>

- **Stable ID:** `metric-synthesis-generative-recall`
- **Aliases:** generative-recall, GENERATIVE-RECALL, Generative Recall
- **Task:** `synthesis`

### Formula

```math
\mathrm{Recall}=\frac{1}{|R|}\sum_{r\in R}\mathbf{1}[r\in\widehat{\mathcal M}_G]
```

### 한국어

Generative Recall은 실제 특징 중 생성 특징의 이웃 기반 지지집합이 덮는 비율을 추정합니다.

#### 특징

- 생성 집합이 분리된 reference mode를 누락하면 값이 낮아집니다.
- 생성 sample이 reference 지지집합의 더 넓은 영역에 퍼지면 값이 올라갈 수 있습니다.

#### 주의점

- sample을 넓게 퍼뜨리면 coverage와 함께 unsupported sample도 늘 수 있습니다.
- 작은 reference 집합에서는 희귀 mode 추정이 불안정할 수 있습니다.
- 모델을 비교할 때 지지집합 estimator와 k를 같게 유지해야 합니다.

#### 함께 보는 지표

Generative Precision과 함께 읽고, 특징 공간 scatter에서 coverage와 unsupported spread를 구분합니다.

### English

Generative Recall estimates the fraction of real features covered by the neighborhood-based support of generated features.

#### Features

- Drops when a generated set omits a separated reference mode.
- Can increase when generated samples spread across more of the reference support.

#### Caveats

- Spreading samples broadly can raise coverage while also introducing unsupported samples.
- Rare modes may be unstable in a small reference set.
- The support estimator and k must match when models are compared.

#### Complements

Read with Generative Precision and inspect the feature-space scatter to distinguish coverage from unsupported spread.

## 지표 보완 관계 / Metric relationships

### 한국어

각 metric은 연결돼 있지만 같은 질문을 하지 않으므로, 어떤 통계와 지지집합을 택하느냐에 따라 앞서는 예측이 달라질 수 있습니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 1·2차 moment가 mode를 숨김 | FID | Generative Recall |
| 유한 표본 estimator 동작 | FID | KID |
| coverage 없는 fidelity | Generative Precision | Generative Recall |
| unsupported sample을 포함한 coverage | Generative Recall | Generative Precision |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Synthesis 분포 보고 | 실제·생성 의료영상 cohort 비교 | FID + KID + Generative Precision + Generative Recall + 특징 공간 plot | 전역 moment 차이, kernel discrepancy, fidelity, coverage를 함께 검토합니다. |

### English

These metrics answer related but non-identical questions, so the selected prediction can change with the statistic and support definition.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| First and second moments hide modes | FID | Generative Recall |
| Finite-sample estimator behavior | FID | KID |
| Fidelity without coverage | Generative Precision | Generative Recall |
| Coverage with unsupported samples | Generative Recall | Generative Precision |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Synthesis distribution report | Compare real and generated medical-image cohorts | FID + KID + Generative Precision + Generative Recall + feature-space plot | Global moment separation, kernel discrepancy, fidelity, and coverage are reviewed together. |

## 임상 시나리오 / Clinical scenarios

### 희귀 병변 생성: 한 mode가 덮이지 않는 경우 / Rare-lesion generation: one mode stays uncovered

<a id="scenario-synthesis-rare-lesion-mode-coverage"></a>

- **Stable ID:** `scenario-synthesis-rare-lesion-mode-coverage`
- **Task:** `synthesis`

#### 한국어

- **Situation:** 알고리즘 개발용 조영증강 병변 합성 코호트
- **Modality:** 뇌 MRI generation
- **At stake:** 합성 세트가 흔한 병변과 희귀 병변의 형태를 함께 표현해야 합니다.
- **Consequence:** sample이 한 reference mode 가까이에만 머물면 다른 mode가 비어 있을 수 있습니다.

A는 Generative Precision에서, B는 FID·KID·Generative Recall에서 앞섭니다. fidelity와 coverage가 서로 다른 sample을 가리킵니다.

**Reference:** PPT 11–12, 16–17번 슬라이드; Kynkäänniemi et al., NeurIPS 2019.

#### English

- **Situation:** Synthetic contrast-enhanced lesion cohort for algorithm development
- **Modality:** Brain MRI generation
- **At stake:** The generated set is expected to represent common and rare lesion appearances.
- **Consequence:** A model can keep samples near one reference mode while leaving another mode uncovered.

A leads on Generative Precision while B leads on FID, KID, and Generative Recall; fidelity and coverage point to different samples.

**Reference:** PPT slides 11–12 and 16–17; Kynkäänniemi et al., NeurIPS 2019.

### 합성 screening 코호트: 이상점과 일관된 이동 / Synthetic screening cohort: outliers versus coherent shift

<a id="scenario-synthesis-screening-off-support"></a>

- **Stable ID:** `scenario-synthesis-screening-off-support`
- **Task:** `synthesis`

#### 한국어

- **Situation:** 합성 영상을 screening 학습 세트에 추가하는 상황
- **Modality:** 흉부 X-ray generation
- **At stake:** support coverage와 off-manifold sample이 모두 downstream cohort를 바꿀 수 있습니다.
- **Consequence:** 소수의 unsupported sample과 일관된 feature shift는 요약값에 서로 다르게 반영됩니다.

이 소표본에서는 B가 FID에서, A가 KID와 두 support metric에서 앞섭니다. estimator와 support 정의를 결과와 함께 밝혀야 합니다.

**Reference:** PPT 16–17번 슬라이드; Bińkowski et al., ICLR 2018.

#### English

- **Situation:** Synthetic images augment a screening training set
- **Modality:** Chest radiography generation
- **At stake:** Both support coverage and off-manifold samples can change the downstream cohort.
- **Consequence:** A few unsupported samples and a coherent feature shift affect the summaries differently.

B leads on FID, while A leads on KID and both support metrics under this finite sample; the estimator and support definition must be named.

**Reference:** PPT slides 16–17; Bińkowski et al., ICLR 2018.

### Unpaired translation: 실제 mode 사이의 bridge / Unpaired translation: a bridge between real modes

<a id="scenario-synthesis-translation-bridge"></a>

- **Stable ID:** `scenario-synthesis-translation-bridge`
- **Task:** `synthesis`

#### 한국어

- **Situation:** paired GT가 없는 source-to-target modality translation
- **Modality:** CT-to-MR translation
- **At stake:** target appearance를 맞추는 과정에서 unsupported anatomy가 생기지 않아야 합니다.
- **Consequence:** global moment가 가까워도 reference mode 사이에 sample이 놓일 수 있습니다.

A는 Generative Recall에서, B는 FID·KID·Generative Precision에서 앞섭니다. scatter가 scalar moment에 압축된 bridge sample을 드러냅니다.

**Reference:** PPT 13, 16, 18, 24번 슬라이드.

#### English

- **Situation:** Unpaired source-to-target modality translation
- **Modality:** CT-to-MR translation
- **At stake:** Global target appearance should not be achieved by unsupported intermediate anatomy.
- **Consequence:** Moment alignment can coexist with samples that lie between reference modes.

A leads on Generative Recall, while B leads on FID, KID, and Generative Precision; the scatter reveals bridge samples that scalar moments compress.

**Reference:** PPT slides 13, 16, 18, and 24.

### 작은 validation batch: FID와 KID의 분리 / Small validation batch: FID and KID separate

<a id="scenario-synthesis-small-sample-kid"></a>

- **Stable ID:** `scenario-synthesis-small-sample-kid`
- **Task:** `synthesis`

#### 한국어

- **Situation:** 작은 held-out batch에서 두 restoration 모델을 비교하는 상황
- **Modality:** 저자장-고자장 MRI synthesis
- **At stake:** 검토할 실패 사례의 우선순위를 finite-sample estimate로 정합니다.
- **Consequence:** unbiased KID 추정값은 음수가 될 수 있고 support metric과 다른 순위를 낼 수 있습니다.

A는 FID·KID·Generative Recall에서, B는 Generative Precision에서 앞섭니다. sample 수와 estimator convention도 결과의 일부입니다.

**Reference:** PPT 11–12, 18번 슬라이드; Chong & Forsyth, CVPR 2020.

#### English

- **Situation:** Two restoration models are compared on a small held-out batch
- **Modality:** Low-field to high-field MRI synthesis
- **At stake:** Finite-sample estimates are being used to choose which failure cases to review.
- **Consequence:** The unbiased KID estimate can be negative and can rank samples differently from support metrics.

A leads on FID, KID, and Generative Recall while B leads on Generative Precision; sample count and estimator convention remain part of the result.

**Reference:** PPT slides 11–12 and 18; Chong & Forsyth, CVPR 2020.

# 위험 예측 / Risk Prediction

<a id="topic-risk-prediction"></a>

**Stable ID:** `topic-risk-prediction`

### 한국어 개요

Risk prediction은 현재 label의 yes/no만이 아니라 미래 event probability 또는 time-to-event risk를 예측합니다. 따라서 discrimination·calibration·prediction error·clinical utility를 분리하고 time horizon과 censoring 규칙을 명시해야 합니다. risk stratification·subgroup analysis·TRIPOD+AI·PROBAST+AI는 pooled scalar가 제공하지 못하는 검증을 더합니다.

### English overview

Risk prediction estimates a future event probability or time-to-event risk, not only a present yes/no label. Evaluation therefore separates discrimination, calibration, prediction error, and clinical utility while making the time horizon and censoring rule explicit. Risk stratification, subgroup analysis, TRIPOD+AI, and PROBAST+AI add checks that a pooled scalar cannot provide.

## AUROC — 고정 horizon의 discrimination / AUROC — fixed-horizon discrimination

<a id="metric-risk-prediction-auroc"></a>

- **Stable ID:** `metric-risk-prediction-auroc`
- **Aliases:** auroc, AUROC, AUROC — fixed-horizon discrimination, AUROC — 고정 horizon의 discrimination
- **Task:** `risk-prediction`

### Formula

```math
\mathrm{AUROC}=P(s_i>s_j\mid Y_i=1,\;Y_j=0)
```

### 한국어

AUROC는 고정 horizon 안에 event가 발생한 환자가 그 시점까지 event가 없는 환자보다 높은 score를 받는지 묻습니다.

#### 특징

- 모든 score threshold에 걸친 순위 분리를 요약합니다.
- 하나의 고정 horizon에서는 event-by-time 이진 비교로 읽을 수 있습니다.

#### 주의점

- horizon 전에 censor된 환자는 label을 알 수 없으므로 censoring 처리법을 명시해야 합니다.
- AUROC는 30% 같은 예측 확률이 실제 관측 빈도와 맞는지 알려주지 않습니다.
- 순위 통계만으로 action threshold나 임상 net benefit을 정할 수 없습니다.

#### 함께 보는 지표

같은 horizon의 Calibration·Brier score와 함께 보고, 실제 action threshold에서 DCA를 확인합니다.

### English

AUROC asks whether a case with an event by a fixed horizon receives a higher score than a case without an event by that horizon.

#### Features

- Summarizes ranking separation across all score thresholds.
- At one fixed horizon, the task can be read as a binary event-by-time comparison.

#### Caveats

- A case censored before the horizon has an unknown label and needs an explicit censoring method.
- AUROC does not say whether a predicted probability such as 30% matches the observed frequency.
- A high ranking statistic does not determine the action threshold or net clinical benefit.

#### Complements

Pair with Calibration and Brier score at the same horizon, then examine DCA at the intended action thresholds.

## C-index — event time의 순서 평가 / C-index — ordering event times

<a id="metric-risk-prediction-c-index"></a>

- **Stable ID:** `metric-risk-prediction-c-index`
- **Aliases:** c-index, C-INDEX, C-index — ordering event times, C-index — event time의 순서 평가
- **Task:** `risk-prediction`

### Formula

```math
C=\frac{N_{\mathrm{concordant}}+0.5N_{\mathrm{ties}}}{N_{\mathrm{comparable}}}
```

### 한국어

C-index는 비교 가능한 환자 pair에서 event가 더 일찍 관측된 환자에게 더 높은 risk score가 배정됐는지 확인합니다.

#### 특징

- 순위 비교를 time-to-event 데이터로 확장합니다.
- event 순서를 사용하고 censoring 아래에서 순서를 판단할 수 있는 pair만 계산합니다.

#### 주의점

- follow-up 전체를 하나의 숫자로 평균하므로 horizon별 변화가 가려질 수 있습니다.
- 연구 간 비교에서는 comparable pair 정의와 censoring 가정이 같아야 합니다.
- C-index는 순서를 평가하며 probability alignment나 임상 결과는 직접 평가하지 않습니다.

#### 함께 보는 지표

명시한 horizon에는 time-dependent AUC를, 확률 정확도에는 Calibration 또는 Integrated Brier score를 함께 봅니다.

### English

C-index checks comparable patient pairs and asks whether the patient with the earlier observed event receives the higher risk score.

#### Features

- Extends rank comparison to time-to-event data.
- Uses event ordering and only pairs whose ordering can be determined under censoring.

#### Caveats

- One number averages across the follow-up period and can hide horizon-specific changes.
- Comparable-pair definitions and censoring assumptions must match across studies.
- C-index evaluates ordering, not probability alignment or clinical consequences.

#### Complements

Use time-dependent AUC for named horizons and Calibration or Integrated Brier score for probability accuracy.

## time-dependent AUC — 시점 t의 discrimination / time-dependent AUC — discrimination at time t

<a id="metric-risk-prediction-time-dependent-auc"></a>

- **Stable ID:** `metric-risk-prediction-time-dependent-auc`
- **Aliases:** time-dependent-auc, TIME-DEPENDENT-AUC, time-dependent AUC — discrimination at time t, time-dependent AUC — 시점 t의 discrimination
- **Task:** `risk-prediction`

### Formula

```math
\mathrm{AUC}(t)=P(s_i>s_j\mid T_i\le t,\;T_j>t)
```

### 한국어

time-dependent AUC는 특정 시점 t에서 discrimination 질문을 반복하므로 horizon에 따라 case와 control 구성이 달라집니다.

#### 특징

- 짧은 follow-up과 긴 follow-up에서 순위 분리가 달라지는지 보여줍니다.
- 1년·3년·5년처럼 임상적으로 해석 가능한 horizon에 값을 연결합니다.

#### 주의점

- estimator마다 case/control 정의와 censoring weight가 다를 수 있습니다.
- horizon 하나만 고르면 다른 follow-up 구간의 양상을 놓칠 수 있습니다.
- 여전히 calibration이나 decision utility를 평가하지 않습니다.

#### 함께 보는 지표

여러 horizon을 plot하고 Integrated Brier score와 horizon별 Calibration을 함께 봅니다.

### English

time-dependent AUC repeats the discrimination question at a named time t, so the set of cases and controls changes with the horizon.

#### Features

- Shows whether ranking separation changes between short and long follow-up.
- Connects a reported value to a clinically interpretable horizon such as 1, 3, or 5 years.

#### Caveats

- Case/control definitions and censoring weights vary by estimator.
- Selecting only one horizon can hide a different pattern elsewhere in follow-up.
- The metric still does not assess calibration or decision utility.

#### Complements

Plot several horizons and pair them with Integrated Brier score plus horizon-matched Calibration.

## Calibration — 예측 확률과 관측 빈도의 정렬 / Calibration — predicted probability vs observed frequency

<a id="metric-risk-prediction-calibration"></a>

- **Stable ID:** `metric-risk-prediction-calibration`
- **Aliases:** calibration, CALIBRATION, Calibration — predicted probability vs observed frequency, Calibration — 예측 확률과 관측 빈도의 정렬
- **Task:** `risk-prediction`

### Formula

```math
P(Y(t)=1\mid \hat p(t)=p)\approx p
```

### 한국어

Calibration은 predicted risk와 실제 event 빈도를 비교합니다. reliability curve는 구간별 어긋남을, slope/intercept와 expected-to-observed ratio는 서로 다른 mismatch를 요약합니다.

#### 특징

- 30% risk라는 말이 비교 가능한 환자 100명 중 약 30건의 event와 대응하는지 직접 확인합니다.
- curve를 통해 risk range별 probability alignment 변화를 볼 수 있습니다.
- slope·intercept·E/O ratio·calibration gap은 서로 다른 이탈을 설명하므로 정의를 유지해야 합니다.

#### 주의점

- binning·smoothing·표본 수·horizon·censoring correction에 따라 추정치가 달라집니다.
- pooled calibration은 site·scanner·인구학·임상 subgroup shift를 숨길 수 있습니다.
- 순위를 보존하면서 확률 전체가 한 방향으로 이동할 수 있습니다.

#### 함께 보는 지표

순위에는 AUROC 또는 C-index를, 결합된 probability error에는 Brier score를 함께 봅니다.

### English

Calibration compares predicted risk with observed event frequency. A reliability curve shows local departures; slope/intercept and the expected-to-observed ratio summarize different forms of mismatch.

#### Features

- Directly tests whether a statement such as 30% risk corresponds to about 30 events per 100 comparable patients.
- The curve reveals where probability alignment changes across the risk range.
- Slope, intercept, E/O ratio, and calibration gap describe different departures and should retain their definitions.

#### Caveats

- Bins, smoothing, sample size, horizon, and censoring correction change the estimate.
- Pooled calibration can hide site, scanner, demographic, or clinical subgroup shifts.
- A model can preserve ranking while systematically shifting probabilities.

#### Complements

Read with AUROC or C-index for ranking and Brier score for combined probability error.

## Brier score — 한 horizon의 probability error / Brier score — probability error at one horizon

<a id="metric-risk-prediction-brier-score"></a>

- **Stable ID:** `metric-risk-prediction-brier-score`
- **Aliases:** brier-score, BRIER-SCORE, Brier score — probability error at one horizon, Brier score — 한 horizon의 probability error
- **Task:** `risk-prediction`

### Formula

```math
\mathrm{BS}(t)=\frac{1}{n}\sum_{i=1}^{n}(\hat p_i(t)-Y_i(t))^2
```

### 한국어

Brier score는 한 horizon에서 예측 event probability와 관측 event indicator 사이의 제곱 차이를 평균합니다.

#### 특징

- 순위 오류와 probability misalignment 모두에 반응합니다.
- 각 환자의 probability error를 공통된 squared-error scale로 모읍니다.

#### 주의점

- 기준 scale은 event prevalence와 평가 horizon에 의존합니다.
- horizon 전에 censor된 환자는 weighting 또는 다른 명시적 처리 규칙이 필요합니다.
- scalar만으로는 error가 ranking·calibration·특정 subgroup 중 어디서 생겼는지 알 수 없습니다.

#### 함께 보는 지표

AUROC와 Calibration을 함께 봐서 probability error의 원인을 분리합니다.

### English

Brier score averages squared differences between the predicted event probability and the observed event indicator at one horizon.

#### Features

- Responds to both ranking mistakes and probability misalignment.
- Keeps each case's probability error visible in a common squared-error scale.

#### Caveats

- Its reference scale depends on event prevalence and the evaluation horizon.
- Censoring before the horizon requires weighting or another explicit handling rule.
- The scalar does not show whether error comes from ranking, calibration, or one subgroup.

#### Complements

Pair with AUROC and Calibration to separate the sources of probability error.

## Integrated Brier score — follow-up 전반의 error / Integrated Brier score — error across follow-up

<a id="metric-risk-prediction-integrated-brier-score"></a>

- **Stable ID:** `metric-risk-prediction-integrated-brier-score`
- **Aliases:** integrated-brier-score, INTEGRATED-BRIER-SCORE, Integrated Brier score — error across follow-up, Integrated Brier score — follow-up 전반의 error
- **Task:** `risk-prediction`

### Formula

```math
\mathrm{IBS}(\tau)=\frac{1}{\tau}\int_0^{\tau}\mathrm{BS}(t)\,dt
```

### 한국어

Integrated Brier score는 한 horizon만 보지 않고 follow-up 구간의 time-specific Brier score를 통합합니다.

#### 특징

- 여러 시점의 probability error를 요약합니다.
- integration interval 자체가 metric 정의에 포함됩니다.

#### 주의점

- 실제 분석은 보통 time-specific survival prediction과 inverse-probability-of-censoring weight를 사용합니다.
- 인터랙티브 demo는 constant-hazard 교육용 curve를 쓰고 각 시점 전에 censor돼 label을 모르는 환자는 제외합니다.
- integration window나 censoring estimator가 다르면 값을 직접 바꿔 읽을 수 없습니다.

#### 함께 보는 지표

임상적으로 중요한 horizon의 time-dependent AUC와 Calibration을 integrated summary 옆에 보고합니다.

### English

Integrated Brier score aggregates time-specific Brier scores across a follow-up interval rather than reporting one horizon alone.

#### Features

- Summarizes probability error across multiple time points.
- Makes the integration interval part of the metric definition.

#### Caveats

- Production estimates usually use time-specific survival predictions and inverse-probability-of-censoring weights.
- The interactive demo uses a constant-hazard teaching curve and excludes labels unknown before each time point.
- Different integration windows or censoring estimators are not directly interchangeable.

#### Complements

Report time-dependent AUC and Calibration at clinically relevant horizons beside the integrated summary.

## DCA와 Net Benefit — action threshold의 utility / DCA and Net Benefit — utility at an action threshold

<a id="metric-risk-prediction-net-benefit"></a>

- **Stable ID:** `metric-risk-prediction-net-benefit`
- **Aliases:** net-benefit, NET-BENEFIT, DCA and Net Benefit — utility at an action threshold, DCA와 Net Benefit — action threshold의 utility
- **Task:** `risk-prediction`

### Formula

```math
\mathrm{NB}(p_t)=\frac{TP}{n}-\frac{FP}{n}\frac{p_t}{1-p_t}
```

### 한국어

Decision curve analysis는 false positive를 threshold odds로 가중해 model-guided action과 treat-all·treat-none 전략의 net benefit을 threshold 전반에서 비교합니다.

#### 특징

- predicted risk를 구체적인 action rule과 연결합니다.
- 어떤 threshold 구간에서 어느 전략이 앞서는지 보여줍니다.
- 선택한 threshold를 통해 FP와 FN의 상대적 결과를 명시합니다.

#### 주의점

- Net benefit은 임상 action·대상 집단·horizon·threshold range에 의존합니다.
- discrimination에서 앞선 모델이 운영 threshold의 net benefit에서도 앞선다고 단정할 수 없습니다.
- 현실적이지 않은 threshold는 수학적으로 계산 가능해도 임상 질문과 연결되지 않습니다.

#### 함께 보는 지표

Calibration으로 probability scale을 확인하고 실제 threshold policy를 DCA와 함께 보고합니다.

### English

Decision curve analysis compares model-guided action with treat-all and treat-none strategies across thresholds by weighting false positives according to the threshold odds.

#### Features

- Links predicted risk to a concrete action rule.
- Shows the threshold ranges where one strategy leads another in net benefit.
- Makes the relative consequence of FP and FN explicit through the chosen threshold.

#### Caveats

- Net benefit depends on the clinical action, eligible population, horizon, and threshold range.
- A discrimination lead does not guarantee a net-benefit lead at the operating threshold.
- Unrealistic thresholds can make a curve clinically irrelevant even when it is mathematically valid.

#### Complements

Use Calibration to verify the probability scale and report the actual threshold policy beside DCA.

## Risk stratification · subgroup · TRIPOD+AI · PROBAST+AI / Risk stratification, subgroups, TRIPOD+AI, and PROBAST+AI

<a id="metric-risk-prediction-risk-governance"></a>

- **Stable ID:** `metric-risk-prediction-risk-governance`
- **Aliases:** risk-governance, RISK-GOVERNANCE, Risk stratification, subgroups, TRIPOD+AI, and PROBAST+AI, Risk stratification · subgroup · TRIPOD+AI · PROBAST+AI
- **Task:** `risk-prediction`

### 한국어

risk group, Kaplan–Meier 또는 cumulative-incidence curve, subgroup breakdown, transparent reporting, risk-of-bias 평가는 patient-level metric을 대신하는 값이 아니라 보조 검증입니다.

#### 특징

- risk-group curve는 group 단위 outcome이 시간 축에서 분리되는지 보여줍니다.
- 인구학·임상 subgroup 분석은 pooled performance가 배치 환경에서도 유지되는지 확인합니다.
- TRIPOD+AI는 transparent reporting을, PROBAST+AI는 risk of bias와 applicability를 구조화합니다.

#### 주의점

- risk-group separation만으로 개별 예측 확률의 calibration을 입증할 수 없습니다.
- subgroup 표본 수와 다중 비교 때문에 차이가 불안정할 수 있습니다.
- reporting·bias tool은 performance metric이 아니며 metric table의 한 값으로 합치면 안 됩니다.

#### 함께 보는 지표

primary metric set·subgroup breakdown·reporting checklist·bias/applicability assessment를 서로 다른 evidence layer로 유지합니다.

### English

Risk groups, Kaplan–Meier or cumulative-incidence curves, subgroup breakdowns, transparent reporting, and risk-of-bias assessment are supporting checks rather than replacements for patient-level metrics.

#### Features

- Risk-group curves show whether outcomes separate over time at the group level.
- Demographic and clinical subgroup analysis tests whether pooled performance persists across deployment contexts.
- TRIPOD+AI structures transparent reporting; PROBAST+AI examines risk of bias and applicability.

#### Caveats

- Risk-group separation does not prove that individual predicted probabilities are calibrated.
- Subgroup sample sizes and multiplicity can make apparent differences unstable.
- Reporting and bias tools are not performance metrics and should not be collapsed into the metric table.

#### Complements

Keep the primary metric set, subgroup breakdown, reporting checklist, and bias/applicability assessment as separate evidence layers.

## 지표 보완 관계 / Metric relationships

### 한국어

Risk-prediction metric은 서로 다른 질문에 답하므로 예측 A가 ordering에서 앞서도 예측 B가 probability error나 threshold-specific utility에서 앞설 수 있습니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| probability alignment 없는 ranking | AUROC / C-index | Calibration |
| 한 horizon이 time variation을 숨김 | AUROC / Brier score | time-dependent AUC / Integrated Brier score |
| action consequence 없는 통계 성능 | C-index | DCA / Net Benefit |
| pooled 결과가 deployment shift를 숨김 | overall cohort metric | subgroup analysis |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Risk prediction 평가 보고 | censoring이 있는 임상 event prediction model 평가 | C-index + time-dependent AUC + Calibration + Brier score / Integrated Brier score + DCA + subgroup analysis | ordering·probability alignment·time-varying error·action utility·transportability를 분리해 검토합니다. |

### English

Risk-prediction metrics answer different questions, so prediction A can lead on ordering while prediction B leads on probability error or threshold-specific utility.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Ranking without probability alignment | AUROC / C-index | Calibration |
| One horizon hides time variation | AUROC / Brier score | time-dependent AUC / Integrated Brier score |
| Statistical performance without action consequences | C-index | DCA / Net Benefit |
| Pooled result hides deployment shift | Overall cohort metrics | Subgroup analysis |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Risk prediction evaluation report | Evaluate a censored clinical event prediction model | C-index + time-dependent AUC + Calibration + Brier score / Integrated Brier score + DCA + subgroup analysis | Ordering, probability alignment, time-varying error, action utility, and transportability remain separate. |

## 임상 시나리오 / Clinical scenarios

### 재발 risk: 순위 분리와 probability alignment / Recurrence risk: rank separation vs probability alignment

<a id="scenario-risk-prediction-recurrence-ranking-calibration"></a>

- **Stable ID:** `scenario-risk-prediction-recurrence-ranking-calibration`
- **Task:** `risk-prediction`

#### 한국어

- **Situation:** 두 모델이 근치 치료 뒤 5년 재발 risk를 예측합니다.
- **Modality:** 영상 + 임상 변수
- **At stake:** 모델 A는 이른 event 순서를 더 분리하고, 모델 B는 확률을 관측 event rate에 더 가깝게 둡니다.
- **Consequence:** 환자 순위와 그 순위에 붙은 probability가 서로 다른 방향으로 비교를 이끌 수 있습니다.

C-index와 horizon-specific AUC는 ordering을, Calibration gap과 Brier score는 probability scale을 강조합니다.

**Reference:** Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.

#### English

- **Situation:** Two models estimate five-year recurrence risk after curative treatment.
- **Modality:** Imaging plus clinical variables
- **At stake:** Model A separates earlier events, while model B keeps probabilities closer to the observed event rate.
- **Consequence:** Patient ordering and the probability attached to that ordering can lead the comparison in different directions.

C-index and horizon-specific AUC emphasize ordering; Calibration gap and Brier score emphasize the probability scale.

**Reference:** Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.

### 진행 risk: horizon이 비교 집합을 바꿈 / Progression risk: the horizon changes the comparison set

<a id="scenario-risk-prediction-horizon-censoring"></a>

- **Stable ID:** `scenario-risk-prediction-horizon-censoring`
- **Task:** `risk-prediction`

#### 한국어

- **Situation:** 이른 event·늦은 event·불완전 follow-up이 섞인 cohort를 4년 진행 risk로 평가합니다.
- **Modality:** 종양 longitudinal imaging
- **At stake:** horizon 전에 censor된 환자는 censoring estimator 없이 known event-by-horizon label을 가질 수 없습니다.
- **Consequence:** horizon을 바꾸면 C-index pair와 time-dependent AUC·Brier score에 들어가는 환자가 달라집니다.

time-aware metric은 comparable case를 정의한 horizon·censoring rule과 분리해 해석할 수 없습니다.

**Reference:** Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.

#### English

- **Situation:** Progression risk is reviewed at four years in a cohort with early events, late events, and incomplete follow-up.
- **Modality:** Longitudinal oncology imaging
- **At stake:** A patient censored before the horizon cannot be assigned a known event-by-horizon label without a censoring estimator.
- **Consequence:** Changing the horizon changes which pairs inform C-index and which cases enter time-dependent AUC or Brier score.

Time-aware metrics are inseparable from the horizon and censoring rule used to define comparable cases.

**Reference:** Park et al. Review of statistical methods for evaluating survival prediction models. Korean J Radiol. 2021.

### 추적 intervention: ranking과 net benefit / Follow-up intervention: ranking vs net benefit

<a id="scenario-risk-prediction-intervention-threshold"></a>

- **Stable ID:** `scenario-risk-prediction-intervention-threshold`
- **Task:** `risk-prediction`

#### 한국어

- **Situation:** 한 진료팀이 5년 예측 risk로 강화 영상 추적 대상자를 정합니다.
- **Modality:** risk-guided surveillance
- **At stake:** action threshold는 missed event와 불필요한 follow-up의 상대적 결과를 반영합니다.
- **Consequence:** ranking에서 앞선 모델과 선택 threshold의 net benefit에서 앞선 전략이 다를 수 있습니다.

DCA는 명시한 threshold의 decision rule을 평가하며 AUROC나 C-index의 ordering을 그대로 이어받지 않습니다.

**Reference:** Vickers AJ, Elkin EB. Decision curve analysis. Med Decis Making. 2006.

#### English

- **Situation:** A service uses predicted five-year risk to decide who receives intensified imaging follow-up.
- **Modality:** Risk-guided surveillance
- **At stake:** The action threshold encodes how a missed event is weighed against an unnecessary follow-up.
- **Consequence:** A model can lead on ranking while another strategy leads in net benefit at the selected threshold.

DCA evaluates a decision rule at explicit thresholds; it does not inherit the ordering of AUROC or C-index.

**Reference:** Vickers AJ, Elkin EB. Decision curve analysis. Med Decis Making. 2006.

### 외부 site: pooled metric이 subgroup shift를 가림 / External site: pooled metrics hide subgroup shift

<a id="scenario-risk-prediction-site-subgroup-shift"></a>

- **Stable ID:** `scenario-risk-prediction-site-subgroup-shift`
- **Task:** `risk-prediction`

#### 한국어

- **Situation:** event rate와 acquisition pathway가 다른 두 병원에서 risk model을 평가합니다.
- **Modality:** 다기관 임상 배치
- **At stake:** pooled ranking과 error는 site-specific probability alignment를 숨길 수 있습니다.
- **Consequence:** 배치 보고에는 pooled metric set 옆에 site·clinical subgroup breakdown이 필요합니다.

risk stratification과 subgroup analysis는 transportability 검토를 돕고, TRIPOD+AI·PROBAST+AI는 reporting·bias assessment를 performance metric과 분리합니다.

**Reference:** Evaluation Metric: Risk Prediction slides 13–14 (source deck, 2026-07-24).

#### English

- **Situation:** A risk model is evaluated across two hospitals with different event rates and acquisition pathways.
- **Modality:** Multi-site clinical deployment
- **At stake:** Pooled ranking and error can obscure site-specific probability alignment.
- **Consequence:** The deployment report needs site and clinical subgroup breakdowns beside the pooled metric set.

Risk stratification and subgroup analysis support transportability review, while TRIPOD+AI and PROBAST+AI keep reporting and bias assessment separate from performance metrics.

**Reference:** Evaluation Metric: Risk Prediction slides 13–14 (source deck, 2026-07-24).

# 판독자 연구 / Reader Study

<a id="topic-reader-study"></a>

**Stable ID:** `topic-reader-study`

### 한국어 개요

Reader Test는 같은 판독자가 같은 증례를 AI 없이, 그리고 AI intervention과 함께 판독했을 때 무엇이 달라지는지 묻습니다. concurrent·sequential·triage·second reader·prescreening 중 어떤 workflow를 택하느냐가 측정 항목을 결정합니다. 진단 성능, 효율, AI 수용·무시, 일치도, reader/case 이질성, 주관적 부담은 서로 바꿔 쓸 수 없는 paired outcome이며, 통계 추론에서는 reader와 case를 모두 표본 단위로 유지해야 합니다.

### English overview

A Reader Test asks how the same readers handle the same cases without and with an AI intervention. The clinical scenario and workflow—concurrent, sequential, triage, second reader, or prescreening—determine what should be measured. Diagnostic performance, efficiency, reliance, agreement, reader/case heterogeneity, and subjective workload are paired but non-interchangeable outcomes; inference must retain both reader and case as sampling units.

## AI 보조 Sensitivity / Specificity / Assisted Sensitivity / Specificity

<a id="metric-reader-study-assisted-sensitivity-specificity"></a>

- **Stable ID:** `metric-reader-study-assisted-sensitivity-specificity`
- **Aliases:** assisted-sensitivity-specificity, ASSISTED-SENSITIVITY-SPECIFICITY, Assisted Sensitivity / Specificity, AI 보조 Sensitivity / Specificity
- **Task:** `reader-study`

### Formula

```math
\begin{aligned}\mathrm{Sensitivity}&=\frac{TP}{TP+FN}\\[4pt]\mathrm{Specificity}&=\frac{TN}{TN+FP}\end{aligned}
```

### 한국어

Sensitivity와 Specificity는 사전에 정한 의사결정 임계값에서 단독 판독과 AI 보조 판독의 양성 증례 탐지와 음성 증례 배제를 비교합니다.

#### 특징

- 놓친 양성 증례와 새로 생긴 위양성 판단을 분리합니다.
- 같은 reader–case 관측에서 paired change를 계산할 수 있습니다.
- 임상 workflow에 맞는 operating threshold를 사전에 고정할 수 있습니다.

#### 주의점

- Sensitivity 상승과 Specificity 하락이 함께 생길 수 있어 어느 한 방향이 전체 workflow를 요약하지 않습니다.
- 여러 임계값과 endpoint를 검정한다면 multiplicity control을 사전에 정해야 합니다.
- Reader Test는 reader와 case가 반복되므로 독립 표본을 가정한 일반 검정을 그대로 쓰면 안 됩니다.

#### 함께 보는 지표

Reading Time, 오류 교정률, Automation-bias rate, MRMC paired effect를 함께 봅니다.

### English

Sensitivity and Specificity compare positive-case detection and negative-case rejection under unaided and AI-assisted reading at a prespecified decision threshold.

#### Features

- Keeps missed positive cases separate from new false-positive decisions.
- A paired change can be computed on the same reader–case observations.
- The operating threshold can be aligned with the intended clinical workflow.

#### Caveats

- A sensitivity gain can coincide with a specificity loss; neither direction summarizes the whole workflow.
- Multiple thresholds and endpoints need prespecified multiplicity control.
- Reader Test inference must account for repeated readers and repeated cases rather than applying an ordinary independent-sample test.

#### Complements

Read with Reading Time, Error-correction rate, Automation-bias rate, and the MRMC paired effect.

## 오류 교정률 — Error-correction rate / Error-correction rate

<a id="metric-reader-study-error-correction-rate"></a>

- **Stable ID:** `metric-reader-study-error-correction-rate`
- **Aliases:** error-correction-rate, ERROR-CORRECTION-RATE, Error-correction rate, 오류 교정률 — Error-correction rate
- **Task:** `reader-study`

### Formula

```math
\mathrm{Correction\ Rate}=\frac{N(U\neq Y,\ A=Y)}{N(U\neq Y)}
```

### 한국어

오류 교정률은 단독 판독에서 틀렸던 판단 중 AI 보조 후 최종 판단이 맞게 바뀐 비율입니다.

#### 특징

- Sequential workflow의 initial→final change를 직접 따라갑니다.
- 교정 가능한 human error와 끝까지 남은 오류를 나눕니다.
- 증례 난이도, 판독자군, AI 정오에 따라 층화할 수 있습니다.

#### 주의점

- 처음에 맞았던 증례에서 새 오류가 생겨도 높은 값이 나올 수 있습니다.
- 분모는 판독자 숙련도와 case spectrum에 따라 달라집니다.
- 최종 교정이 AI 때문인지 판독자 자체 재검토 때문인지는 이 값만으로 알 수 없습니다.

#### 함께 보는 지표

이로운 변화와 해로운 변화를 함께 세기 위해 Automation-bias rate와 AI 수용률을 같이 봅니다.

### English

Error-correction rate is the fraction of unaided errors that become correct after the AI-assisted decision.

#### Features

- Directly follows initial-to-final change in a sequential workflow.
- Separates recoverable human errors from cases that remain incorrect.
- Can be stratified by case difficulty, reader group, or AI correctness.

#### Caveats

- A high value can coexist with newly induced errors on cases the reader initially answered correctly.
- The denominator changes with reader skill and case spectrum.
- The metric does not by itself establish whether the AI or the reader caused the final correction.

#### Complements

Pair with Automation-bias rate and AI acceptance rate so beneficial and harmful changes are counted together.

## Automation-bias rate / AI acceptance / Automation-bias rate / AI acceptance

<a id="metric-reader-study-automation-bias-rate"></a>

- **Stable ID:** `metric-reader-study-automation-bias-rate`
- **Aliases:** automation-bias-rate, AUTOMATION-BIAS-RATE, Automation-bias rate / AI acceptance
- **Task:** `reader-study`

### Formula

```math
\begin{aligned}\mathrm{Bias\ Rate}&=\frac{N(U=Y,\ A\neq Y)}{N(U=Y)}\\\mathrm{Acceptance}&=\frac{N(U\neq AI,\ A=AI)}{N(U\neq AI)}\end{aligned}
```

### 한국어

Automation-bias rate는 처음에 맞았지만 AI 보조 후 틀린 판단으로 바뀐 비율이고, AI acceptance는 판독자와 AI가 처음 불일치했을 때 최종적으로 AI를 따른 비율입니다.

#### 특징

- 모든 판단 변화를 한 범주로 합치지 않고 해로운 reliance를 드러냅니다.
- AI 제안의 정오와 판독자 행동을 연결합니다.
- 맞는 AI를 무시한 증례와 틀린 AI를 수용한 증례를 case level에서 검토할 수 있습니다.

#### 주의점

- Acceptance는 품질 판정이 아닙니다. 맞는 제안과 틀린 제안을 수용했을 때의 결과는 다릅니다.
- Concurrent workflow에서는 protocol이 단독 판정을 따로 기록하지 않으면 clean baseline이 없습니다.
- Binary count는 confidence, localization, 판단 변경 이유를 숨길 수 있습니다.

#### 함께 보는 지표

오류 교정률, Reader–AI agreement, disagreement case의 정성 검토를 함께 봅니다.

### English

Automation-bias rate counts initially correct decisions that become wrong after assistance, while AI acceptance asks how often readers follow the AI when they initially disagree.

#### Features

- Makes harmful reliance visible instead of treating every decision change as one category.
- Links reader behavior to whether the AI suggestion was correct or incorrect.
- Supports case-level review of overruled correct AI and accepted wrong AI.

#### Caveats

- Acceptance is not a quality grade: accepting a correct suggestion and accepting an incorrect suggestion have different consequences.
- Concurrent workflows may not expose a clean unaided decision unless the protocol records one.
- Binary counts can hide confidence, localization, and the reason for a change.

#### Complements

Read with Error-correction rate, Reader–AI agreement, and qualitative review of disagreement cases.

## Reading Time / Reading Time

<a id="metric-reader-study-reading-time"></a>

- **Stable ID:** `metric-reader-study-reading-time`
- **Aliases:** reading-time, READING-TIME, Reading Time
- **Task:** `reader-study`

### Formula

```math
\Delta T=\frac{1}{N}\sum_{r,c}\left(T^{\mathrm{AI}}_{rc}-T^{\mathrm{unaided}}_{rc}\right)
```

### 한국어

Reading Time은 같은 reader–case의 단독 판독 시간과 AI intervention 후 판독 시간을 짝지어 효율 변화를 측정합니다.

#### 특징

- 진단 정확도만으로 보이지 않는 workflow burden을 드러냅니다.
- Paired trajectory로 시간 변화가 공통적인지 reader마다 다른지 볼 수 있습니다.
- 초/증례 단위로 임상 해석이 가능합니다.

#### 주의점

- 판독시간은 우측 꼬리가 긴 경우가 많아 log transform과 reader random effect가 필요할 수 있습니다.
- 시간 감소와 새 오류 증가 또는 Sensitivity 하락이 함께 생길 수 있습니다.
- UI latency, 교육 효과, case order가 관찰된 차이를 교란할 수 있습니다.

#### 함께 보는 지표

속도를 단독 endpoint로 보지 말고 AI 보조 Sensitivity / Specificity와 NASA-TLX를 같이 봅니다.

### English

Reading Time measures efficiency by pairing each reader–case duration before and after the AI intervention.

#### Features

- Captures workflow burden that diagnostic accuracy alone cannot show.
- Paired trajectories reveal whether speed changes are shared or reader-specific.
- The unit remains clinically interpretable in seconds per case.

#### Caveats

- Reading times are commonly right-skewed; a log transform and a reader random effect may be needed.
- Faster reading can coincide with more induced errors or lower sensitivity.
- Interface latency, training, and case order can confound the observed difference.

#### Complements

Pair with assisted Sensitivity / Specificity and NASA-TLX rather than treating speed as a standalone endpoint.

## Reader–AI agreement — 관측 일치율과 Cohen’s κ / Reader–AI agreement — observed agreement and Cohen’s κ

<a id="metric-reader-study-reader-ai-agreement"></a>

- **Stable ID:** `metric-reader-study-reader-ai-agreement`
- **Aliases:** reader-ai-agreement, READER-AI-AGREEMENT, Reader–AI agreement — observed agreement and Cohen’s κ, Reader–AI agreement — 관측 일치율과 Cohen’s κ
- **Task:** `reader-study`

### Formula

```math
\kappa=\frac{p_o-p_e}{1-p_e}
```

### 한국어

관측 일치율은 판독자와 AI 판단이 같은 비율이고, Cohen’s κ는 두 판단의 주변 양성률로 기대되는 우연 일치를 뺍니다.

#### 특징

- Raw matching과 관측 marginal에서 기대되는 agreement를 구분합니다.
- Reader–AI disagreement는 complementary error를 검토할 증례를 찾습니다.
- Inter-reader와 intra-reader 변형으로 session 간 재현성을 볼 수 있습니다.

#### 주의점

- κ는 유병률과 marginal imbalance에 민감하므로 관측 일치율을 함께 표시해야 합니다.
- Agreement는 correctness가 아닙니다. 두 판단이 같은 오답일 수 있습니다.
- 3명 이상 rater 또는 연속형 rating에는 Fleiss κ나 ICC가 더 적절할 수 있습니다.

#### 함께 보는 지표

Reference 기반 accuracy와 오류 교정/automation-bias transition count를 함께 봅니다.

### English

Observed agreement is the fraction of matching reader and AI decisions; Cohen’s κ subtracts the agreement expected from their marginal positive rates.

#### Features

- Distinguishes raw matching from agreement expected by chance under the observed marginals.
- Reader–AI disagreement identifies cases for complementary-error review.
- Inter-reader and intra-reader variants can track reproducibility across sessions.

#### Caveats

- κ is sensitive to prevalence and marginal imbalance, so observed agreement should be displayed beside it.
- Agreement does not determine correctness; two agents can agree on the same wrong answer.
- Fleiss κ or ICC may be more appropriate for more than two raters or continuous ratings.

#### Complements

Read with reference-based accuracy and the Error-correction / Automation-bias transition counts.

## Paired effect와 MRMC 추론 / Paired effect and MRMC inference

<a id="metric-reader-study-mrmc-paired-effect"></a>

- **Stable ID:** `metric-reader-study-mrmc-paired-effect`
- **Aliases:** mrmc-paired-effect, MRMC-PAIRED-EFFECT, Paired effect and MRMC inference, Paired effect와 MRMC 추론
- **Task:** `reader-study`

### Formula

```math
Y_{rc}=\mu+\tau_{\mathrm{AI}}+R_r+C_c+(RC)_{rc}+\varepsilon_{rc}
```

### 한국어

MRMC 또는 mixed-effects 분석은 reader variance, case variance, 상관 구조를 유지하면서 AI condition effect를 추정합니다.

#### 특징

- 모든 관측이 독립이라고 가정하지 않고 reader와 case를 모두 표본 단위로 사용합니다.
- Reader-level과 case-level heterogeneity를 분석할 수 있습니다.
- Controlled Reader Test의 paired·crossover·washout 설계와 맞습니다.

#### 주의점

- 이 dashboard는 descriptive paired effect만 계산합니다. 유효한 confidence interval은 사전 지정한 MRMC 또는 mixed model이 필요합니다.
- Reader 수가 적으면 case가 많아도 reader 모집단 일반화가 제한됩니다.
- Power planning에는 reader 수, case 수, effect size, correlation, multiplicity가 함께 들어가야 합니다.

#### 함께 보는 지표

Endpoint에 맞는 방법을 씁니다. reader-level AUROC는 MRMC, PPV/NPV는 clustered bootstrap, Reading Time은 LMM, AI acceptance는 mixed logistic regression이 대응합니다.

### English

An MRMC or mixed-effects analysis estimates the AI-condition effect while retaining reader variance, case variance, and their correlation structure.

#### Features

- Uses both readers and cases as sampling units rather than pretending all observations are independent.
- Supports reader-level and case-level heterogeneity analyses.
- Matches paired, crossover, and washout designs used in controlled Reader Tests.

#### Caveats

- The dashboard reports descriptive paired effects only; a valid confidence interval requires the prespecified MRMC or mixed model.
- A small reader sample limits generalization to the reader population even when many cases are included.
- Reader count, case count, effect size, correlation, and multiplicity must be considered during power planning.

#### Complements

Use endpoint-specific methods: MRMC for reader-level AUROC, clustered bootstrap for PPV/NPV, LMM for Reading Time, and mixed logistic regression for AI acceptance.

## Workload도 짝지어 비교한다 — NASA-TLX와 ordinal rating / Subjective workload — NASA-TLX and ordinal ratings

<a id="metric-reader-study-subjective-workload"></a>

- **Stable ID:** `metric-reader-study-subjective-workload`
- **Aliases:** subjective-workload, SUBJECTIVE-WORKLOAD, Subjective workload — NASA-TLX and ordinal ratings, Workload도 짝지어 비교한다 — NASA-TLX와 ordinal rating
- **Task:** `reader-study`

### Formula

```math
\mathrm{Raw\ TLX}=\frac{1}{6}\sum_{d=1}^{6}x_d
```

### 한국어

NASA-TLX는 정신·신체·시간·수행·노력·좌절 rating을 요약하고, Likert item은 objective reference가 불완전할 때 사용성·신뢰·현실성·유용성을 직접 묻습니다.

#### 특징

- Performance endpoint가 측정하지 않는 부담과 수용성을 드러냅니다.
- 더 빠르거나 더 정확한 workflow가 채택되지 않는 이유를 설명할 수 있습니다.
- 정답 기준이 불완전한 image synthesis·denoising 등의 task에도 적용할 수 있습니다.

#### 주의점

- Likert item은 ordinal입니다. 분포나 중앙값을 보고하고 필요하면 ordinal 또는 비모수 분석을 사용합니다.
- 질문 문구, scale anchor, 조사 시점도 measurement의 일부입니다.
- Self-report는 진단 성능이나 직접 관찰한 workflow behavior를 대신하지 않습니다.

#### 함께 보는 지표

NASA-TLX 또는 Likert rating을 Reading Time, 진단 endpoint, acceptance behavior와 함께 봅니다.

### English

NASA-TLX summarizes mental, physical, temporal, performance, effort, and frustration ratings; Likert items capture usability, trust, realism, or perceived utility when no objective reference exists.

#### Features

- Surfaces burden and acceptance that performance endpoints do not measure.
- Can explain why a faster or more accurate workflow is not adopted.
- Is applicable to image synthesis, denoising, and other tasks where the reference criterion is incomplete.

#### Caveats

- Likert items are ordinal; report distributions or medians and use ordinal or nonparametric analyses when appropriate.
- Question wording, scale anchors, and administration timing are part of the measurement.
- Self-report does not replace diagnostic performance or direct workflow observations.

#### Complements

Pair NASA-TLX or Likert ratings with Reading Time, diagnostic endpoints, and acceptance behavior.

## 지표 보완 관계 / Metric relationships

### 한국어

Reader Test에서는 진단 성능, 효율, reliance, agreement, burden이 서로 다른 방향으로 움직일 수 있으므로 여러 outcome을 함께 봅니다.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| 교정된 오류만 보면 새로 생긴 오류가 숨음 | 오류 교정률 | Automation-bias rate |
| 정확도만 보면 workflow burden이 숨음 | AI 보조 Sensitivity / Specificity | Reading Time + NASA-TLX |
| 일치가 같은 오답일 수 있음 | Cohen’s κ | Reference 기반 accuracy + disagreement review |
| 평균 변화가 reader/case heterogeneity를 숨김 | Pooled paired effect | MRMC + reader-level·case-level 분석 |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Controlled Reader Test 보고 | 같은 증례에서 단독 판독과 AI 보조 판독 비교 | Sensitivity/Specificity + Reading Time + 오류 교정/새 오류 count + agreement + MRMC CI | 진단 효과, 효율, reliance, 재현성, reader/case uncertainty를 함께 검토합니다. |

### English

Reader Tests combine outcomes because the clinical effect can move in different directions across diagnostic performance, efficiency, reliance, agreement, and burden.

| Blind spot | Metric with the blind spot | Caught by |
|---|---|---|
| Corrections can hide newly induced errors | Error-correction rate | Automation-bias rate |
| Accuracy can hide workflow burden | Assisted Sensitivity / Specificity | Reading Time + NASA-TLX |
| Agreement can be shared error | Cohen’s κ | Reference-based accuracy + disagreement review |
| A mean change can hide reader/case heterogeneity | Pooled paired effect | MRMC + reader-level and case-level analysis |

| Benchmark | Task | Combination | Perspective |
|---|---|---|---|
| Controlled Reader Test report | Compare unaided and AI-assisted reading on shared cases | Sensitivity/Specificity + Reading Time + correction/induced-error counts + agreement + MRMC CI | Diagnostic effect, efficiency, reliance, reproducibility, and reader/case uncertainty are reviewed together. |

## 임상 시나리오 / Clinical scenarios

### 보고서 초안 순차 제공: 시간과 오류 교정의 분리 / Sequential report drafting: speed and corrections separate

<a id="scenario-reader-study-sequential-report-generation"></a>

- **Stable ID:** `scenario-reader-study-sequential-report-generation`
- **Task:** `reader-study`

#### 한국어

- **Situation:** 판독자가 흉부 X-ray를 먼저 판독한 뒤 AI가 생성한 report draft를 수정합니다.
- **Modality:** 흉부 X-ray report generation
- **At stake:** Draft가 판독시간을 줄이고 놓친 소견을 회복할 수 있지만, 틀린 문장을 새로 만들거나 강화할 수도 있습니다.
- **Consequence:** 같은 paired session에서도 sensitivity, specificity, correction rate, reading time이 서로 다른 방향으로 움직일 수 있습니다.

이 교육용 상태에서는 AI 보조 판독이 sensitivity와 시간에서, 단독 판독이 specificity에서 앞섭니다. Transition count에는 교정된 오류와 새 오류가 모두 보입니다.

**Reference:** 근거 PPT 13번 슬라이드: Hong et al., Radiology 2025, “Value of using a generative AI model in chest radiography reporting: a reader study” (판독자 5명, CXR 758장, 4주 washout).

#### English

- **Situation:** Radiologists first interpret a chest radiograph and then revise an AI-generated report draft.
- **Modality:** Chest radiography report generation
- **At stake:** The draft may reduce reading time and recover missed findings, but it can also introduce or reinforce an incorrect statement.
- **Consequence:** The same paired sessions can move sensitivity, specificity, correction rate, and reading time in different directions.

AI-assisted reading leads on sensitivity and time, while unaided reading leads on specificity in this teaching state. The transition counts show both corrected and newly induced errors.

**Reference:** Source PPT slide 13: Hong et al., Radiology 2025, “Value of using a generative AI model in chest radiography reporting: a reader study” (5 readers, 758 CXR, 4-week washout).

### 예후 예측 동시 보조: subgroup 효과가 남는 경우 / Concurrent prognosis support: subgroup effects remain visible

<a id="scenario-reader-study-concurrent-prognosis"></a>

- **Stable ID:** `scenario-reader-study-concurrent-prognosis`
- **Task:** `reader-study`

#### 한국어

- **Situation:** 임상의가 AI의 환자 생존곡선 예측을 보면서 재발 위험을 추정합니다.
- **Modality:** 대장암 간전이 prognosis
- **At stake:** 전체 paired estimate가 변해도 효과는 경력과 예측 시점에 따라 달라질 수 있습니다.
- **Consequence:** Pooled mean은 이득을 얻은 reader와 틀린 제안을 따른 reader의 차이를 숨길 수 있습니다.

두 reader의 paired trajectory가 다릅니다. 전체 accuracy·시간·workload를 reader-level과 case-level heterogeneity와 함께 해석해야 합니다.

**Reference:** 근거 PPT 14번 슬라이드: Chen et al., npj Digital Medicine 2026, “Impact of an AI prognostic tool on clinician performance in colorectal liver metastases” (판독자 12명, 166건, 5주 washout).

#### English

- **Situation:** Clinicians view an AI-predicted survival curve while estimating recurrence risk.
- **Modality:** Colorectal liver metastasis prognosis
- **At stake:** The effect may differ by experience and time horizon even when the overall paired estimate changes.
- **Consequence:** A pooled mean can hide a reader who benefits and another who follows incorrect suggestions.

The two readers have different paired trajectories. Aggregate accuracy, time, and workload should be interpreted with reader-level and case-level heterogeneity.

**Reference:** Source PPT slide 14: Chen et al., npj Digital Medicine 2026, “Impact of an AI prognostic tool on clinician performance in colorectal liver metastases” (12 readers, 166 cases, 5-week washout).

### AI 불일치: 오류 교정과 새 오류의 공존 / AI disagreement: corrections and induced errors coexist

<a id="scenario-reader-study-automation-bias"></a>

- **Stable ID:** `scenario-reader-study-automation-bias`
- **Task:** `reader-study`

#### 한국어

- **Situation:** 판독자가 같은 증례에 대한 AI 제안을 본 뒤 처음 진단을 수정할 수 있습니다.
- **Modality:** 진단 영상
- **At stake:** 맞는 제안을 수용하면 오류를 회복하지만 틀린 제안을 수용하면 처음의 정답을 뒤집을 수 있습니다.
- **Consequence:** Acceptance percentage 하나만으로 appropriate reliance와 automation bias를 구분할 수 없습니다.

같은 reader가 맞는 AI 제안과 틀린 제안을 모두 수용합니다. 오류 교정률, automation-bias rate, 관측 일치율, reference 기반 accuracy는 서로 다른 질문을 답합니다.

**Reference:** 근거 PPT 8번 슬라이드: Lee et al., Radiology 2023; case-level heterogeneity 예시는 Kim et al., Radiology: Artificial Intelligence 2024 및 Yu et al., Nature Medicine 2024.

#### English

- **Situation:** Readers can revise their initial diagnosis after seeing an AI suggestion on the same case.
- **Modality:** Diagnostic imaging
- **At stake:** Accepting a correct suggestion can recover an error; accepting a wrong suggestion can overturn a correct decision.
- **Consequence:** A single acceptance percentage cannot distinguish appropriate reliance from automation bias.

The same readers accept correct and incorrect AI suggestions. Error-correction rate, automation-bias rate, observed agreement, and reference-based accuracy answer different questions.

**Reference:** Source PPT slide 8: Lee et al., Radiology 2023; case-level heterogeneity examples from Kim et al., Radiology: Artificial Intelligence 2024 and Yu et al., Nature Medicine 2024.

### Reference가 불완전한 과제: 객관·주관 endpoint / Reference-limited task: objective and subjective endpoints

<a id="scenario-reader-study-subjective-workload"></a>

- **Stable ID:** `scenario-reader-study-subjective-workload`
- **Task:** `reader-study`

#### 한국어

- **Situation:** Definitive target image가 없을 수 있는 합성·denoising·초해상도 영상을 판독자가 평가합니다.
- **Modality:** 의료영상 synthesis 및 enhancement
- **At stake:** Pixel metric과 perceived diagnostic utility, realism, trust, reading burden이 어긋날 수 있습니다.
- **Consequence:** Ordinal rating과 NASA-TLX는 다른 measurement axis를 더하지만 scale과 분석법을 사전에 정해야 합니다.

Objective paired table도 sensitivity·specificity·시간·workload에 따라 다른 방향을 가리킵니다. Ordinal rating은 이 endpoint를 대체하지 않고 맥락을 더합니다.

**Reference:** 근거 PPT 17번 슬라이드: reference criterion이 불완전한 task의 Likert scale, NASA-TLX, acceptance/trust 설문.

#### English

- **Situation:** Readers assess synthesized, denoised, or super-resolved images where a definitive target image may be unavailable.
- **Modality:** Medical image synthesis and enhancement
- **At stake:** Pixel metrics can diverge from perceived diagnostic utility, realism, trust, or reading burden.
- **Consequence:** Ordinal ratings and NASA-TLX add a different measurement axis, but their scale and analysis must be prespecified.

The objective paired table can point in different directions across sensitivity, specificity, time, and workload; ordinal ratings add context rather than replacing those endpoints.

**Reference:** Source PPT slide 17: Likert scales, NASA-TLX, and acceptance/trust questionnaires for tasks with incomplete reference criteria.
