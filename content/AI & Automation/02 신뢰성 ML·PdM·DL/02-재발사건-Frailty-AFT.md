---
title: "02 재발 사건 — Frailty·AFT"
description: "Andersen–Gill·PWP·Gap time, Frailty 무작위 효과와 이질성, AFT 가속 수명 모델. 4권 3장."
tags: [SurvivalAnalysis, RecurrentEvents, Frailty, AFT]
created: 2026-12-29
modified: 2026-12-29
---

# 02 재발 사건 — Frailty·AFT

4권 3장. 한 설비가 여러 번 고장 나면 같은 설비의 고장들은 서로 독립이 아니다. 이걸 무시하면 "어떤 자산이 원래 자주 고장 난다"는 이질성이 다른 위험 요인 추정을 왜곡한다.

## 재발 사건 모델

| 모델 | 아이디어 | 언제 |
|---|---|---|
| Andersen–Gill (AG) | 모든 고장을 같은 위험 과정으로, 시간은 관측 시작부터 | 전체 고장 강도의 위험 요인 |
| PWP (Prentice–Williams–Peterson) | $k$번째 고장마다 기준 위험을 따로 | 고장 횟수에 따라 위험이 변할 때 |
| Gap time 모델 | 직전 고장부터 시간을 다시 잼 | 재생 가정(수리 후 리셋)에 가까울 때 |
| Frailty (공유 무작위 효과) | 자산마다 관측되지 않은 차이를 무작위 효과로 | 자산 간 고장 성향 차이가 클 때 |

## Frailty (허약성)

같은 설비 유형이라도 어떤 자산은 원래 더 자주 고장 난다(설치 상태, 위치). 이 관측되지 않은 개체 차이를 무작위 효과로 넣은 것이 frailty 모델이다.

$$
h_i(t) = z_i \cdot h_0(t) \cdot \exp(b \cdot x), \qquad z_i \sim \text{Gamma}(\text{평균 } 1,\ \text{분산 } \theta)
$$

- $z_i$ : 자산 $i$의 "허약함". $\theta$가 클수록 자산 간 차이가 크다.
- 효과: frailty를 넣으면 bad actor 효과가 다른 위험 요인 추정을 왜곡하지 않는다.
- $\theta$ 자체가 "자산 간 이질성이 얼마나 큰가"의 지표다. 앞서 본 자산별 고장 건수의 분산/평균(과분산)과 같은 맥락이다.

## AFT (가속 수명 모델, Accelerated Failure Time)

$$
\log T = b_0 + b_1 x_1 + \dots + \sigma \varepsilon
$$

$$
\exp(b_1) = 1.3 \quad \rightarrow \quad \text{그 조건에서 수명이 1.3배 길어짐}
$$

Cox가 "위험이 몇 배"라면 AFT는 "수명이 몇 배"로 해석한다. 현업에는 AFT 해석이 더 직관적일 때가 많다("공급사 B 부품은 수명이 30% 짧다"). Weibull AFT는 Cox와 AFT 둘 다로 해석할 수 있는 특별한 경우다.

```python
from lifelines import WeibullAFTFitter, CoxPHFitter

aft = WeibullAFTFitter()
cols = ["days", "failed", "is_vendor_b", "peak_season"]
aft.fit(df[cols], duration_col="days", event_col="failed")
aft.print_summary()      # exp(coef) = 수명 배수

# 재발 사건: Andersen–Gill은 시간을 관측 시작부터 두고 자산 ID로 cluster 처리
from lifelines import CoxTimeVaryingFitter
```

## 자주 하는 실수

- **같은 설비의 반복 고장을 독립으로 넣기.** frailty·cluster 보정 없이 표준오차가 과소평가된다.
- **곱셈 회귀(Cox)의 위험비를 "수명 배수"로 바꿔 말하기.** AFT는 $\exp(b)$가 수명 배수다.
- **frailty의 $\theta$를 "고장률"로 읽기.** 자산 간 이질성의 크기다.
- **gap time과 calendar time을 섞기.** gap time은 직전 고장부터 다시 잰다.

## 체크포인트

- [ ] 재발 사건을 다루는 모델(AG·PWP·gap time·frailty)을 골랐나
- [ ] 자산별 이질성 $\theta$를 확인했나
- [ ] 위험비(Cox)와 수명 배수(AFT) 해석을 구분했나
- [ ] 시간 기준(관측 시작 vs 직전 고장)을 명시했나

## 이어지는 곳

- KM·Cox → [[01-생존분석-KM-Logrank-Cox|01 생존분석 — KM·Log-rank·Cox]]
- 자산별 고장률 축소 → [[03-계층Bayesian-경험적베이즈|03 계층 Bayesian · 경험적 베이즈]]
- 과분산 → [[05-건수모델-포아송-음이항-GLM|Data & Statistics · 05 건수 모델]]
