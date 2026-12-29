---
title: "01 Weibull 심화 — 확률도·경쟁 위험·혼합 분포"
description: "확률도와 Benard 근사, 같은 η 다른 β의 해석, 경쟁 위험 처리 규칙, 혼합 Weibull과 3모수 Weibull. 2권 5장."
tags: [Reliability, Weibull, CompetingRisks]
---

# 01 Weibull 심화 — 확률도·경쟁 위험·혼합 분포


<figure class="kb-chart">
  <img src="/assets/charts/weibull_curves.png" alt="Weibull 위험함수 h(t)와 신뢰도 R(t) 곡선 — β=0.7 초기 고장, β=1.0 우발 고장, β=2.5 마모 고장 (η=100 공통)" loading="lazy">
  <figcaption>같은 η=100에서도 β 하나로 위험의 방향이 달라진다. β&lt;1(앰버)은 초반 위험이 높고 줄어드는 초기 고장, β=1(슬레이트)은 일정한 우발 고장, β&gt;1(네이비)은 시간이 갈수록 위험이 커지는 마모 고장이다.</figcaption>
</figure>

## 분석 흐름

1. **분석 단위 정하기** — 고장 모드(부위 × 메커니즘) 단위. 서로 다른 모드를 섞으면 β가 1 쪽으로 평균화된다.
2. **수명 구간 만들기** — 재생점(교체 등)에서 다음 고장까지. 마지막 구간은 중도절단.
3. **분포 적합** — Weibull MLE(1권 2장). 필요하면 대수정규와 비교.
4. **적합도 확인** — Weibull 확률도에서 점들이 직선 근처인지 본다.
5. **불확실성** — β·η의 신뢰구간(bootstrap 또는 Fisher 정보).
6. **의사결정 지표** — B10, MTTF, 목표 신뢰도에서의 교체 시점.

## Weibull 확률도

Weibull CDF를 변형하면 직선이 된다.

$$
\ln\!\bigl(-\ln(1-F(t))\bigr) = \beta \ln t - \beta \ln \eta
$$

x축에 $\ln t$, y축에 $\ln(-\ln(1-F))$를 찍으면 Weibull을 따르는 데이터는 직선이 되고, **기울기가 β**다. 꺾인 선이 보이면 서로 다른 모드가 섞였을 가능성이 크다(혼합 Weibull).

$F(t)$는 순위로 근사한다(Benard 근사):

$$
F \approx \frac{i - 0.3}{n + 0.4}
$$

$i$는 고장 순위, $n$은 전체 개수. 중도절단이 있으면 $n$은 위험 집합 기준으로 조정한다.

## 같은 η, 다른 β — 평균만 보면 틀린다

| β | η | B10 | MTTF | 해석 |
|---|---:|---:|---:|---|
| 2.0 | 500일 | 162일 | 443일 | 마모. 160일 근처 교체 검토 |
| 0.6 | 500일 | 12일 | 752일 | 초기 고장. 평균 수명은 길지만 10%는 12일 안에 고장 |

$$
B10 = \eta \bigl(-\ln 0.9\bigr)^{1/\beta}, \qquad
MTTF = \eta \cdot \Gamma\!\bigl(1 + 1/\beta\bigr)
$$

β=0.6인 부품은 MTTF가 더 긴데도 초반 고장이 훨씬 많다. 교체하면 오히려 위험이 올라간다. 평균(MTTF) 하나만 보고 교체 주기를 정하면 정반대로 간다.

## 경쟁 위험 (Competing risks)

한 부품이 여러 방식으로 고장 날 수 있다(예: 부품이 마모로도, 급유 고갈로도). 한 모드의 수명을 볼 때 다른 모드로 먼저 고장 나면 이 모드의 수명은 관측되지 않는다.

| 사건 | 분석 중인 모드 A의 처리 |
|---|---|
| 모드 A 고장 | 고장(failed = 1), 시계 0으로 |
| 다른 모드로 교체 | 중도절단(failed = 0), 부품이 새것이므로 시계 0으로 |
| 다른 모드로 조정·청소 | 무시, 부품 나이는 계속 흐름 |

이렇게 하면 모드별 원인별 위험(cause-specific hazard)을 추정하게 된다. 다른 모드로 교체됐을 때 그냥 버리면 수명이 짧게, 비스듬하게 추정된다.

## 혼합 Weibull (Mixture)

부품 일부는 조립 불량으로 초기에 고장 나고($\beta<1$), 나머지는 마모로 고장 나면($\beta>1$), 하나의 Weibull로는 맞지 않는다. 이럴 때 두 Weibull을 섞은 모델을 쓴다.

$$
F(t) = p\,F_1(t;\beta_1,\eta_1) + (1-p)\,F_2(t;\beta_2,\eta_2)
$$

확률도에서 S자나 꺾인 선이 보이면 의심한다. 해석은 "$p$ 비율은 초기 불량, 나머지는 마모"이고, 처방도 둘로 나뉜다(설치 품질 개선 + 교체 주기).

## 3모수 Weibull

최소 수명 $\gamma$(이 시간 전에는 절대 고장 안 남)가 있는 경우 $t$ 대신 $(t-\gamma)$를 쓴다. 데이터가 적으면 과적합되기 쉬우니 물리적 근거가 있을 때만 쓴다.

```python
import numpy as np

# 확률도 좌표: 고장만으로 순위를 매기고 Benard 근사로 F를 잡는다.
def weibull_plot_xy(t_fail, n_total):
    t = np.sort(np.asarray(t_fail, dtype=float))
    i = np.arange(1, len(t) + 1)
    F = (i - 0.3) / (n_total + 0.4)          # 중도절단이 있으면 n_total은 위험 집합 기준
    x = np.log(t)
    y = np.log(-np.log(1 - F))
    return x, y

x, y = weibull_plot_xy([150, 210, 260, 330, 400, 450], n_total=10)
slope, intercept = np.polyfit(x, y, 1)       # slope ≈ β, exp(-intercept/slope) ≈ η
print(f"beta≈{slope:.2f}, eta≈{np.exp(-intercept / slope):.0f}")
```

점들이 직선에서 체계적으로 벗어나는지 눈으로 보고, R² 하나로 "Weibull이다"라고 닫지 않는다.


## 체크포인트

- [ ] 분석 단위가 부위 × 메커니즘인가
- [ ] 마지막 구간과 타 모드 교체를 중도절단으로 넣었나
- [ ] 확률도에서 직선성과 꺾임을 눈으로 확인했나
- [ ] β·η의 신뢰구간을 붙였나
- [ ] β<1 모드에 시간기준 교체를 제안하지 않았나
- [ ] 혼합 분포가 의심되면 두 모집단으로 나눠 봤나

## 이어지는 곳

- MLE·중도절단 코드 → [[02-MLE-중도절단|Data & Statistics · 02 MLE와 중도절단]]
- 신뢰구간·bootstrap → [[03-신뢰구간-Bootstrap-Wilson|Data & Statistics · 03 신뢰구간 · Bootstrap · Wilson]]
- 수리가능 시스템 추세 → [[02-수리가능-시스템-HPP-NHPP-재생-GRP|02 수리가능 시스템 — HPP·NHPP·재생·GRP]]
