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
