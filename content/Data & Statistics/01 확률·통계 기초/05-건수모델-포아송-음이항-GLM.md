---
title: "05 건수 모델 — 포아송·음이항·GLM"
description: "과분산 확인, 음이항 분포, 노출과 offset, rate ratio 해석, bad actor 판정. 1권 6장."
tags: [Statistics, Poisson, NegativeBinomial, GLM]
---

# 05 건수 모델 — 포아송·음이항·GLM


## 포아송의 가정과 과분산

포아송은 **분산 = 평균**을 가정한다. 실제 정비 데이터는 자산마다 고장률이 달라서 분산이 평균보다 훨씬 크다. 이것을 과분산(overdispersion)이라고 한다.

예제: 자산 10대의 고장 건수가 0, 0, 1, 2, 15, 0, 1, 3, 0, 20 → 평균 4.2, 분산 51.5, 분산/평균 = 12.3. 포아송이라면 1 근처여야 한다.

과분산을 무시하면? 포아송 기준으로는 "정상적인 흩어짐"까지 이상으로 보여서 bad actor를 너무 많이 잡는다.

## 음이항 분포 (Negative Binomial)

$$
\text{분산} = \mu + \frac{\mu^2}{k}
$$

$k$가 작을수록 과분산이 크고, $k \to \infty$이면 포아송이다. 자산마다 고장률이 감마분포로 흩어져 있고, 각 자산 안에서는 포아송으로 고장 난다고 보는 모델과 같다.

## GLM(일반화 선형 모델)과 offset

"자산 수가 많은 달은 고장도 많다"를 보정하려면 노출(exposure)을 넣어야 한다.

$$
\ln(\text{기대 고장 건수}) = \ln(\text{노출}) + b_0 + b_1 \cdot (\text{시스템 모델}) + b_2 \cdot (\text{월}) + \dots
$$

$\ln(\text{노출})$은 계수를 추정하지 않고 1로 고정하는 **offset**이다.

- **노출(exposure)** — 자산 수 × 일수, 가동 시간 등. 고장 "률"을 보기 위한 분모.
- **계수 해석** — $\exp(b_1) = 1.5$면 "그 시스템 모델은 고장률이 1.5배". rate ratio라고 부른다.

```python
import numpy as np
import statsmodels.api as sm

# y: 월×시스템군 고장 건수, X: 더미·연속 공변량, exposure: 자산 수 × 가동일수
model = sm.GLM(
    y, X,
    family=sm.families.NegativeBinomial(alpha=0.2),
    offset=np.log(exposure),
).fit()
print(np.exp(model.params))       # 비율(rate ratio)로 해석
```

## bad actor 판정을 바꾼다

bad actor를 포아송 단측검정으로 뽑으면 과분산 때문에 과다 판정이 난다. 음이항이나 경험적 베이즈(→ [[03-계층Bayesian-경험적베이즈|03 계층 Bayesian · 경험적 베이즈]])로 바꾸면 과다 판정이 줄어든다. 노출이 짧은 자산이 우연히 몇 건 났다고 바로 bad actor가 되는 것도 막을 수 있다.

월별 고장 건수를 "월 + 시스템군 고정효과 + 노출 offset"의 음이항 GLM으로 보면, 기록 관행 변화와 실제 추세를 일부 분리할 수 있다.


## 체크포인트

- [ ] 건수 데이터의 분산/평균을 확인했나
- [ ] 과분산이면 음이항($k$) 또는 경험적 베이즈를 썼나
- [ ] 노출(자산 수 × 일수·가동시간)을 offset으로 넣었나
- [ ] 계수를 $\exp$로 바꿔 rate ratio로 해석했나
- [ ] 기록 관행 변화 시점을 모형에 더미로 넣어 봤나

## 이어지는 곳

- 포아송 분포 기초 → [[01-분포와-위험함수-PDF-CDF-R-h|01 분포와 위험함수]]
- 경험적 베이즈 축소 → [[03-계층Bayesian-경험적베이즈|AI & Automation · 03 계층 Bayesian]]
- 관행 변화 더미 → [[03-기록-관행-변화-탐지-CUSUM|02 데이터 품질·결측 · 03 기록 관행 변화 탐지]]
