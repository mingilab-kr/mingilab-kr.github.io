---
title: "03 계층 Bayesian · 경험적 베이즈"
description: "No·Complete·Partial pooling, 계층 Weibull 모델 구조, Gamma–Poisson 경험적 베이즈 축소. 4권 4장."
tags: [Bayesian, Hierarchical, EmpiricalBayes]
created: 2026-12-29
modified: 2026-12-29
---

# 03 계층 Bayesian · 경험적 베이즈

4권 4장. 고장 10∼30건짜리 모드가 많다. 각자 따로 Weibull을 적합하면 β 신뢰구간이 너무 넓어 판정을 못 하고, 반대로 전부 합치면 모드 간 차이를 무시하게 된다.

## 세 가지 선택

| 방식 | 내용 | 문제 |
|---|---|---|
| No pooling (완전 분리) | 모드마다 따로 추정 | 작은 모드는 불안정 |
| Complete pooling (완전 합침) | 모두 같은 β로 | 모드 간 차이 무시 |
| Partial pooling (부분 공유) | 모드별 β가 "공통 분포"에서 나온다고 가정 | 데이터가 적은 모드는 평균 쪽으로, 많은 모드는 자기 데이터 쪽으로 |

## 계층 Weibull 모델 구조

```
상위 (설비군·메커니즘 그룹 g):  μ_g, σ_g        ← 그룹의 평균 log β와 흩어짐
하위 (고장 모드 m):            log β_m ~ Normal(μ_g, σ_g)
                               log η_m ~ Normal(ν_g, τ_g)
데이터:                        수명 t ~ Weibull(β_m, η_m), 중도절단 포함
```

출력은 모드마다 β의 사후분포다. "$\beta_m > 1$일 확률 = 87%"처럼 바로 의사결정에 쓸 수 있다. PyMC나 Stan으로 구현한다.

```python
# PyMC 개념 스케치
import pymc as pm

with pm.Model(coords={"mode": modes}):
    mu_b = pm.Normal("mu_b", 0, 1, dims="group")
    sd_b = pm.HalfNormal("sd_b", 0.5, dims="group")
    log_beta = pm.Normal("log_beta", mu_b[group_idx], sd_b[group_idx], dims="mode")
    # ... log_eta, Weibull likelihood + censoring
    idata = pm.sample(2000, tune=2000, target_accept=0.95, chains=4)
```

## 경험적 베이즈 (Empirical Bayes) — 간단한 근사

계층 모델을 다 만들기 어렵다면, 고장률 같은 단순한 값에는 경험적 베이즈가 충분하다.

예: 자산별 고장률 축소 (Gamma–Poisson)

- 전체 자산에서 사전분포 추정: 고장률 $\sim \text{Gamma}(\alpha, \beta)$ (평균 $\alpha/\beta$)
- 자산 $i$: 노출 $E_i$ 동안 $y_i$건 고장
- 사후 평균 고장률 $= \dfrac{\alpha + y_i}{\beta + E_i}$

사전 $\text{Gamma}(2, 20)$(평균 하루 0.10건), 어떤 자산이 20일 동안 5건이면:

$$
\text{단순 추정}: \frac{5}{20} = 0.25, \qquad
\text{경험적 베이즈}: \frac{2 + 5}{20 + 20} = 0.175
$$

노출이 짧은 자산의 "우연히 높은" 고장률이 평균 쪽으로 당겨져 bad actor 과다 판정이 줄어든다. 노출이 긴 자산은 자기 데이터를 거의 그대로 유지한다.

```python
alpha, beta = 2.0, 20.0
def eb_rate(y, exposure):
    return (alpha + y) / (beta + exposure)

print(eb_rate(5, 20), eb_rate(5, 200))   # 0.175, 0.0318
```

## 자주 하는 실수

- **모드마다 따로 β를 뽑아 "판정 불가"로 끝내기.** partial pooling이나 경험적 베이즈로 축소한다.
- **모든 모드를 하나로 합치기.** β 차이를 없앤다.
- **노출이 짧은 자산에 단순 고장률을 그대로 써서 bad actor로 잡기.**
- **경험적 베이즈를 완전한 Bayesian으로 설명하기.** 사전분포를 데이터 전체에서 추정한 근사다.

## 체크포인트

- [ ] 작은 모드에 축소(partial pooling·EB)를 적용했나
- [ ] 계층 모델의 상위 분포(그룹)를 정의했나
- [ ] "β > 1일 확률"처럼 사후분포를 의사결정 문장으로 바꿨나
- [ ] 노출을 $E_i$에 넣어 짧은 노출을 축소했나

## 이어지는 곳

- Bayesian 기초 → [[06-Bayesian-기초-축소-신용구간|Data & Statistics · 06 Bayesian 기초]]
- Frailty → [[02-재발사건-Frailty-AFT|02 재발 사건 — Frailty·AFT]]
- 이상 감지 → [[04-이상감지-EWMA-CUSUM-IsolationForest|04 이상 감지 — EWMA·CUSUM·Isolation Forest]]
