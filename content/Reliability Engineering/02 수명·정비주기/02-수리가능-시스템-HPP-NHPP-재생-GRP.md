---
title: "02 수리가능 시스템 — HPP·NHPP·재생·GRP"
description: "HPP·NHPP·재생 과정의 가정, Laplace 검정과 한계, Reverse Arrangement·Lewis–Robinson, Crow-AMSAA, Kijima 가상 나이, MCF. 2권 6장."
tags: [Reliability, NHPP, CrowAMSAA, Renewal]
created: 2026-12-29
modified: 2026-12-29
---

# 02 수리가능 시스템 — HPP·NHPP·재생·GRP

2권 6장. 설비 한 대를 계속 고쳐 쓰면 질문이 바뀐다. "부품이 얼마나 사나"가 아니라 **"이 설비의 고장이 시간이 갈수록 잦아지는가, 줄어드는가, 그대로인가"**다.

## 세 가지 모델

| 모델 | 가정 | 고장 강도 | 의미 |
|---|---|---|---|
| HPP (동질 포아송 과정) | 고장이 일정한 비율로 무작위 발생 | 일정 | 나이와 무관 → 시간기준 PM 무효 |
| NHPP (비동질 포아송 과정) | 고장 비율이 시간에 따라 변함, 수리 후 상태는 고장 직전과 같음(최소 수리) | 증가 또는 감소 | 증가 = 노후화, 감소 = 개선 |
| 재생 과정 (Renewal) | 수리 후 새것처럼 회복(완전 수리) | 매 수리 후 리셋 | 고장 간격이 같은 분포 → Weibull 적용 |

## 추세 검정 — Laplace

시간절단, 관측 종료 $T$일 때:

$$
U = \frac{\bar{t} - T/2}{T \sqrt{1/(12n)}}
$$

$\bar{t}$는 고장 시점의 평균, $n$은 고장 수. $U>0$이면 고장이 뒤쪽에 몰림(악화), $U<0$이면 앞쪽에 몰림(개선). $|U| > 1.96$이면 5% 수준에서 유의하다.

예제: 365일 동안 설비 한 대의 고장 10건이 40, 95, 150, 200, 240, 280, 310, 330, 350, 360일에 발생.
- 평균 고장 시점 = 235.5일 (중간인 182.5일보다 뒤)
- $U = (235.5 - 182.5) / (365 \sqrt{1/120}) = 1.59$, $p = 0.11$

고장이 뒤쪽에 몰려 보이지만 10건으로는 5% 수준에서 유의하지 않다. 눈으로 본 "악화"를 통계적으로 확정하려면 데이터가 더 필요하다.

## 검정의 가정을 조심하라

Laplace 검정은 **HPP(고장 간격이 지수분포)**를 기준으로 한다. 재생 과정에서 $\beta<1$이면 고장 직후 재발이 몰려 "개선"처럼 보일 수 있다. 이럴 때는 분포 형태와 무관한 **Reverse Arrangement Test**(고장 간격의 순서만 보는 비모수 검정)나 **Lewis–Robinson 검정**(Laplace 통계량을 고장 간격의 변동계수로 나눔)을 쓴다.

## Crow-AMSAA (Power law NHPP)

누적 고장 수 기대값과 고장 강도:

$$
N(t) = \lambda t^{\beta}, \qquad u(t) = \lambda \beta t^{\beta-1}
$$

시간절단 MLE:

$$
\hat{\beta} = \frac{n}{\sum_i \ln(T/t_i)}, \qquad \hat{\lambda} = \frac{n}{T^{\hat{\beta}}}
$$

위 예제에 적용하면 $\hat{\beta} = 1.65$, $\hat{\lambda} = 0.00058$. $\beta>1$이면 고장 강도가 증가(악화)한다. 다음 30일 동안 기대 고장 수는 $\hat{\lambda}(395^{1.65} - 365^{1.65}) \approx 1.4$건이다.

주의: 여기서 β는 Weibull 부품 수명의 β와 다른 것이다. Crow-AMSAA β는 "설비 전체의 고장 강도가 시간에 따라 어떻게 변하나", Weibull β는 "부품 하나의 수명 분포 모양"이다.

## GRP와 가상 나이 (Kijima 모델)

실제 수리는 완전 수리와 최소 수리 사이 어딘가다. GRP(Generalized Renewal Process)는 복원 계수 $q$로 이를 표현한다.

$$
V_i = V_{i-1} + q \cdot X_i
$$

- $V_i$ : $i$번째 수리 후 가상 나이
- $X_i$ : $i$번째 고장 간격
- $q = 0$ → 완전 수리 (새것과 같음, 재생)
- $q = 1$ → 최소 수리 (고장 직전 나이 그대로, NHPP)
- $0 < q < 1$ → 부분 회복

활용: 조치 유형별로 $q$를 추정하면 "교체는 $q \approx 0$, 조정은 $q \approx 0.7$"처럼 조정이 얼마나 회복시키는지를 데이터로 말할 수 있다. "모든 조치 = 재생점"으로 가정한 것을 검증하는 도구다.

## MCF (Mean Cumulative Function) — 비모수 방법

여러 대의 설비에 대해 "시간 $t$까지 평균 몇 번 고장 났나"를 분포 가정 없이 계산한다. MCF 곡선이 위로 휘면 악화, 직선이면 일정, 아래로 휘면 개선이다. 설비마다 관측 기간이 달라도 계산할 수 있어서 실무에서 먼저 그려보는 그림이다.

```python
import numpy as np

def laplace_U(t, T):
    t = np.asarray(t, dtype=float); n = len(t)
    return (t.mean() - T / 2) / (T * np.sqrt(1 / (12 * n)))

def crow_amsaa_mle(t, T):
    t = np.asarray(t, dtype=float); n = len(t)
    beta = n / np.sum(np.log(T / t))
    lam = n / T ** beta
    return beta, lam

t = [40, 95, 150, 200, 240, 280, 310, 330, 350, 360]
print(laplace_U(t, 365))                 # 1.59
beta, lam = crow_amsaa_mle(t, 365)
print(beta, lam)                         # 1.65, 0.00058
print(lam * (395 ** beta - 365 ** beta)) # 다음 30일 기대 고장 ≈ 1.4
```

## 자주 하는 실수

- **HPP 기준 검정을 그대로 믿고 "개선"으로 읽기.** β<1 재생이면 고장 직후 재발이 몰려 개선처럼 보인다 → RAT·Lewis–Robinson.
- **Laplace와 Crow-AMSAA의 β를 Weibull β와 섞기.**
- **모든 조치를 재생점으로 가정하기.** 조정·청소는 부품 나이를 되돌리지 않는다.
- **설비마다 관측 기간이 다른데 합쳐서 "고장 늘었다"고 말하기.** MCF가 그 이유로 먼저 나왔다.

## 체크포인트

- [ ] 분석 대상이 수리 가능 설비인가
- [ ] 고장 추세를 HPP 기준으로 검정했고 가정 위반을 확인했나
- [ ] Crow-AMSAA β와 Weibull β를 구분해 표기했나
- [ ] 조치 유형별 회복($q$)을 검증했나
- [ ] 여러 대를 합칠 때 MCF를 그려 봤나

## 이어지는 곳

- SCCS로 PM 직후 위험 보기 → [[03-DiD-ITS-SCCS|Data & Statistics · 03 DiD · ITS · SCCS]]
- 재발 사건 모델 → [[02-재발사건-Frailty-AFT|AI & Automation · 02 재발 사건 — Frailty·AFT]]
