---
title: "01 생존분석 — KM·Log-rank·Cox"
description: "Kaplan-Meier 계단식 계산, Log-rank 검정, Cox 비례위험과 위험비, 비례위험 가정 확인. 4권 1∼2장."
tags: [SurvivalAnalysis, KaplanMeier, Cox]
created: 2026-12-29
modified: 2026-12-29
---

# 01 생존분석 — KM·Log-rank·Cox

4권 1∼2장. Weibull은 "수명이 Weibull 모양"이라고 가정한다. Kaplan-Meier는 분포 가정 없이 데이터에서 직접 생존곡선을 그리고, Cox는 "어떤 조건에서 고장 위험이 커지는가"를 회귀로 묻는다.

## Kaplan-Meier (KM)

고장이 일어날 때마다 "그 시점까지 살아 있던 것 중 고장 난 비율"만큼 생존확률을 깎는다.

$$
S(t) = \prod_{i:\ t_i \le t}\Bigl(1 - \frac{d_i}{n_i}\Bigr)
$$

- $n_i$ : 시점 $i$ 직전에 아직 살아 있던(위험 집합) 수
- $d_i$ : 시점 $i$에 고장 난 수
- 중도절단된 것은 고장으로 세지 않고, 그 이후 위험 집합에서만 빠진다

### 손으로 해보는 예제

부품 7개: 30일 고장, 45일 고장, 45일 중도절단, 60일 고장, 80일 중도절단, 100일 고장, 120일 중도절단.

| 시점 | 위험 집합 $n_i$ | 고장 $d_i$ | $1 - d_i/n_i$ | $S(t)$ |
|---:|---:|---:|---:|---:|
| 30일 | 7 | 1 | 6/7 | 0.857 |
| 45일 | 6 | 1 | 5/6 | 0.714 |
| 60일 | 4 | 1 | 3/4 | 0.536 |
| 100일 | 2 | 1 | 1/2 | 0.268 |

45일에 중도절단된 1개는 45일까지는 위험 집합에 있었고($n=6$), 그 뒤로 빠진다(60일의 $n=4$). 80일 중도절단도 같은 방식이다.

<figure class="kb-chart">
  <img src="/assets/charts/km_survival.png" alt="Kaplan-Meier 생존곡선 2그룹 비교 — 개선 전(코랄) vs 개선 후(틸) 계단형 곡선, 중도절단 + 마커, Log-rank 검정 결과" loading="lazy">
  <figcaption>예시 데이터의 Kaplan-Meier 곡선. 고장 시점마다 계단처럼 떨어지고, 중도절단(+)은 곡선을 내리지 않고 이후 위험 집합에서만 뺀다. 두 곡선의 차이는 Log-rank로 검정한다.</figcaption>
</figure>

## Log-rank 검정

두 그룹(예: 공급사 A, B)의 생존곡선이 통계적으로 다른지 검정한다. 각 고장 시점에서 "그룹별 기대 고장 수"와 "실제 고장 수"의 차이를 누적한다.

```python
from lifelines import KaplanMeierFitter
from lifelines.statistics import logrank_test

km = KaplanMeierFitter().fit(durations=df.days, event_observed=df.failed)
km.plot_survival_function()

a, b = df[df.vendor == "A"], df[df.vendor == "B"]
print(logrank_test(a.days, b.days, a.failed, b.failed).p_value)
```

Weibull 가정 확인: KM 곡선을 Weibull 확률도 축에 그려 직선이면 Weibull이 맞고, 꺾이면 혼합이나 다른 분포를 의심한다.

## Cox 비례위험 모델

"Criticality, 설비 모델, 설치 층, 계절, 직전 조치 유형 중 무엇이 고장 위험과 관련 있는가?"를 한 번에 보려면 회귀 모델이 필요하다. 생존 데이터의 표준 회귀가 Cox 모델이다.

$$
h(t \mid x) = h_0(t) \cdot \exp(b_1 x_1 + b_2 x_2 + \dots)
$$

- $h_0(t)$ : 기준 위험 (모양을 가정하지 않음)
- $\exp(b_j)$ : 위험비 (Hazard Ratio, HR)

위험비 해석: $b = 0.405$면 $\text{HR} = e^{0.405} = 1.5$ → 그 조건에서 고장 위험이 1.5배. 연속 변수는 "설치 연수 1년 증가당 HR 1.1 → 1년마다 위험 10% 증가".

$h_0(t)$를 가정하지 않는 것이 장점이다(반모수 모델). 그래서 "Weibull이든 아니든" 위험 요인의 상대 효과를 볼 수 있다.

### 비례위험 가정

Cox는 위험비가 시간에 따라 일정하다고 가정한다. "새 부품일 때는 A 공급사가 2배 위험한데, 1년 뒤에는 같다"면 가정이 깨진다.

확인 방법: **Schoenfeld 잔차 검정**, 또는 $\log(-\log S(t))$ 곡선이 평행한지 본다. 깨지면 시간과의 상호작용 항을 넣거나 기간을 나눠 분석한다.

```python
from lifelines import CoxPHFitter

cols = ["days", "failed", "crit_level", "is_vendor_b", "prev_action_adjust", "peak_season"]
cph = CoxPHFitter()
cph.fit(df[cols], duration_col="days", event_col="failed")
cph.print_summary()          # exp(coef) 열이 위험비, 95% 구간과 p값 함께
cph.check_assumptions(df)    # 비례위험 가정 검정
```

### 실무 아이디어 — 직전 조치 유형을 공변량으로

`prev_action_adjust`(직전 조치가 조정이면 1, 교체면 0)를 넣으면 "조정으로 끝낸 뒤의 재고장 위험이 교체 대비 몇 배인가"를 추정할 수 있다. 이는 "모든 조치 = 재생점"이라는 가정을 데이터로 확인하는 또 하나의 방법이다(→ [[02-수리가능-시스템-HPP-NHPP-재생-GRP|GRP와 복원 계수 q]]).

## 자주 하는 실수

- **중도절단을 고장으로 세기.** KM의 위험 집합에서만 빼고 생존확률은 깎지 않는다.
- **Log-rank p값만 보고 "공급사 차이"를 인과로 말하기.** 교란(설비 모델·설치 층)을 같이 본다.
- **비례위험 가정을 확인하지 않기.** 시간에 따라 위험비가 바뀌면 HR 하나로 요약할 수 없다.
- **위험비를 "고장 확률 몇 배"로 읽기.** 위험(순간 비율) 몇 배이지 누적 확률 몇 배가 아니다.

## 체크포인트

- [ ] KM 위험 집합과 중도절단 처리가 맞나
- [ ] Log-rank 비교는 그룹 정의와 기간이 공정한가
- [ ] Cox의 exp(coef)를 위험비로 해석했나
- [ ] Schoenfeld 잔차·log(−log S)로 비례위험을 확인했나
- [ ] 직전 조치 유형을 공변량으로 넣어 재생 가정을 확인했나

## 이어지는 곳

- 재발 사건·Frailty → [[02-재발사건-Frailty-AFT|02 재발 사건 — Frailty·AFT]]
- Weibull 확률도 → [[01-Weibull-심화-확률도-경쟁위험-혼합분포|Reliability Engineering · 01 Weibull 심화]]
- 데이터 누수 → [[06-전통ML과-딥러닝-PdM-RUL|06 전통 ML과 딥러닝]]
