---
title: "06 Bayesian 기초 — 축소·신용구간"
description: "사후분포, Beta–Binomial 예제, 축소(shrinkage), 계층 모델 미리보기, 신뢰구간과 신용구간의 차이. 1권 7장."
tags: [Statistics, Bayesian, Shrinkage]
---

# 06 Bayesian 기초 — 축소·신용구간


## 핵심 공식

$$
\underbrace{p(\theta \mid \text{data})}_{\text{사후분포}} \propto
\underbrace{p(\theta)}_{\text{사전분포}} \times
\underbrace{p(\text{data} \mid \theta)}_{\text{우도}}
$$

사후분포 ∝ 사전분포 × 우도. 데이터를 본 후의 믿음은, 데이터를 보기 전 믿음과 데이터의 증거를 곱한 것이다.

## 예제 — 재발률 (Beta–Binomial)

사전 지식: "이런 모드의 30일 재발률은 보통 20% 정도" → 사전분포 $\text{Beta}(2, 8)$ (평균 0.2). 데이터: 10건 중 3건 재발 (MLE 30%).

$$
\text{사후분포} = \text{Beta}(2 + 3,\ 8 + 7) = \text{Beta}(5, 15)
$$

$$
\text{사후 평균} = \frac{5}{20} = 0.25, \qquad 90\%\ \text{신용구간} = 11.0\% \sim 41.9\%
$$

데이터가 적으니 사전 지식(20%) 쪽으로 당겨져 25%가 된다. 데이터가 많아지면 데이터 쪽으로 이동한다. 이것이 **축소** (shrinkage)다.

```python
from scipy import stats

post = stats.beta(5, 15)
print(round(post.mean(), 3))                  # 0.25
print(stats.beta.ppf([0.05, 0.95], 5, 15))    # 0.110, 0.419
```

## 계층 모델 (Hierarchical) 미리보기

여러 모드를 동시에 추정하면서 "모드들의 β는 시스템군별 공통 분포에서 나온다"고 두면, 고장이 적은 모드는 같은 시스템군 평균 쪽으로 당겨지고 고장이 많은 모드는 자기 데이터를 따른다(partial pooling). 4권에서 자세히 다룬다.

$$
\log \beta_m \sim \text{Normal}(\mu_g, \sigma_g), \qquad
\log \eta_m \sim \text{Normal}(\nu_g, \tau_g)
$$

## 신뢰구간 vs 신용구간

| | 빈도주의 신뢰구간 | Bayesian 신용구간 |
|---|---|---|
| 해석 | 반복하면 90%가 참값 포함 | 참값이 이 범위에 있을 확률 90% |
| 의사결정 | 간접적 | "β > 1일 확률 87%"처럼 바로 쓸 수 있음 |

신용구간은 의사결정 문장으로 바로 바꿀 수 있다는 게 실무에서 큰 장점이다. "β > 1일 확률 87%"와 "β의 90% 하한 > 1"은 기준선이 다르니 섞어 쓰지 않는다.


## 체크포인트

- [ ] 사전분포와 그 근거를 데이터 보기 전에 적었나
- [ ] 사후분포의 평균과 신용구간을 같이 적었나
- [ ] "β > 1일 확률" 같은 의사결정 문장으로 바꿔 봤나
- [ ] 데이터가 적은 그룹에 축소를 적용했나

## 이어지는 곳

- 계층 Bayesian·경험적 베이즈 → [[03-계층Bayesian-경험적베이즈|AI & Automation · 03 계층 Bayesian · 경험적 베이즈]]
- 신뢰구간·bootstrap → [[03-신뢰구간-Bootstrap-Wilson|03 신뢰구간 · Bootstrap · Wilson]]
- 건수 GLM → [[05-건수모델-포아송-음이항-GLM|05 건수 모델 — 포아송·음이항·GLM]]
