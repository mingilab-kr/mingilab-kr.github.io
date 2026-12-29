---
title: "03 신뢰구간 · Bootstrap · Wilson"
description: "신뢰구간 해석, Bootstrap과 cluster bootstrap, 비율의 Wilson 구간과 Wald의 실패. 1권 3장."
tags: [Statistics, ConfidenceInterval, Bootstrap, Wilson]
created: 2026-12-29
modified: 2026-12-29
---

# 03 신뢰구간 · Bootstrap · Wilson

1권 3장. "β = 1.1"이라는 결과를 보고 마모 고장이라고 결론 내려도 될까? 고장 15건으로 추정한 1.1과 1,500건으로 추정한 1.1은 믿을 수 있는 정도가 다르다. 신뢰구간은 "참값이 이 범위 안에 있을 것"이라는 범위를 함께 알려준다.

## 신뢰구간 해석 — 자주 틀리는 부분

90% 신뢰구간 [0.95, 1.30]의 올바른 의미: 같은 방식으로 데이터를 모으고 구간을 만드는 일을 100번 반복하면, 그중 약 90번은 참값을 포함한다.

실무 해석: **구간이 1을 포함하면 "β > 1(마모)"이라고 단정할 수 없다.** "β의 90% 하한이 1을 넘을 때만 마모로 판정"하는 식으로 기준을 잡는다.

## Bootstrap — 공식 없이 신뢰구간 만들기

복잡한 추정값(β, B10 등)은 신뢰구간 공식이 없거나 어렵다. Bootstrap은 컴퓨터로 해결한다.

1. 원래 데이터에서 같은 개수만큼 복원추출(뽑은 것을 다시 넣고 또 뽑음)로 새 데이터를 만든다.
2. 새 데이터로 추정값(예: β)을 계산한다.
3. 1∼2를 수백∼수천 번 반복한다.
4. 얻은 추정값들의 5% 지점과 95% 지점이 90% 신뢰구간이다.

```python
import numpy as np

rng = np.random.default_rng(7)
t = np.concatenate([t_fail, t_cens])
failed = np.r_[np.ones(len(t_fail)), np.zeros(len(t_cens))]

betas = []
for _ in range(500):
    i = rng.integers(0, len(t), len(t))          # 복원추출 인덱스
    if failed[i].sum() < 3:                      # 고장이 너무 적으면 추정 불가 → 건너뜀
        continue
    betas.append(fit_weibull(t[i], failed[i])[0])  # fit_weibull: 2장의 MLE를 함수로 만든 것

lo, hi = np.percentile(betas, [5, 95])
print(round(lo, 2), round(hi, 2))
```

## Cluster bootstrap — 묶음 단위로 뽑기

같은 자산에서 나온 고장 간격들은 서로 닮았다(같은 설치 상태, 같은 작업 환경). 간격 하나하나를 독립인 것처럼 뽑으면 신뢰구간이 실제보다 좁게 나온다.

해결: 간격이 아니라 **자산 단위로 복원추출**한다. 자산 A가 뽑히면 A의 간격 전부가 함께 들어간다. 간격 단위 bootstrap에서 cluster bootstrap으로 바꾸면 신뢰구간이 넓어지고, 마모로 판정했던 모드 일부가 "우발"로 내려갈 수 있다.

```python
assets = df.asset.unique()
boot = []
for _ in range(500):
    pick = rng.choice(assets, size=len(assets), replace=True)
    sample = pd.concat([df[df.asset == a] for a in pick])
    boot.append(fit_on_interval(sample))
```

## 비율의 신뢰구간 — Wilson 구간

"30일 내 재발률 = 12/40 = 30%"처럼 비율을 볼 때는 Wilson 구간을 쓴다. 교과서의 단순 공식(Wald: $\hat{p} \pm 1.96\sqrt{\hat p(1-\hat p)/n}$)은 표본이 작으면 엉터리가 된다.

| 데이터 | Wald (단순 공식) | Wilson (권장) |
|---|---|---|
| 12 / 40 = 30% | 15.8% ∼ 44.2% | 18.1% ∼ 45.4% |
| 3 / 5 = 60% | 17.1% ∼ 102.9% (불가능한 값) | 23.1% ∼ 88.2% |
| 0 / 10 = 0% | 0% ∼ 0% (구간 없음) | 0% ∼ 27.8% |

Wilson 구간 ($z=1.96$ → 95%):

$$
\text{중심} = \frac{\hat p + z^2/2n}{1 + z^2/n}, \qquad
\text{반폭} = \frac{z\sqrt{\hat p(1-\hat p)/n + z^2/4n^2}}{1 + z^2/n}
$$

재발률 기준(예: "30일 재발 ≥ 35%")으로 판정할 때 Wilson 구간을 붙이면, 건수가 적은 모드의 판정을 보수적으로 할 수 있다.

```python
from statsmodels.stats.proportion import proportion_confint

for k, n in [(12, 40), (3, 5), (0, 10)]:
    lo, hi = proportion_confint(k, n, alpha=0.05, method="wilson")
    print(k, n, round(lo, 3), round(hi, 3))
```

## 자주 하는 실수

- **"참값이 이 구간 안에 있을 확률 90%"라고 말하기.** 빈도주의 신뢰구간은 반복의 90%가 참값을 포함한다는 뜻이다. 확률로 말하려면 Bayesian 신용구간을 쓴다.
- **간격 하나하나를 독립으로 bootstrap하기.** 같은 자산의 간격은 묶여 있다 → cluster bootstrap.
- **작은 표본에 Wald 구간 쓰기.** 3/5에서 102.9%가 나온다 → Wilson.
- **고장이 3건 미만인 bootstrap 재표본을 그대로 넣기.** 추정이 안 되는 표본은 건너뛴다.

## 체크포인트

- [ ] 모든 추정값에 구간을 붙였나
- [ ] 구간이 1(또는 기준값)을 포함하는지 적었나
- [ ] bootstrap을 자산 단위로 뽑았나
- [ ] 비율에는 Wilson을 썼나
- [ ] 재표본 수와 건너뛴 표본 수를 적었나

## 이어지는 곳

- MLE·중도절단 → [[02-MLE-중도절단|02 MLE와 중도절단]]
- 신용구간 → [[06-Bayesian-기초-축소-신용구간|06 Bayesian 기초 — 축소·신용구간]]
- 가설검정 → [[04-가설검정-다중검정-BH|04 가설검정 · 다중검정(BH)]]
