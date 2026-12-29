---
title: "03 P-F 간격 · 비용 모델 · RAM"
description: "P-F 간격과 조건 점검 주기, 비용 최적 교체 모델(Age replacement), 가용도, 직렬·병렬 신뢰도, RBD·FTA. 2권 7∼8장."
tags: [Reliability, PFInterval, Replacement, RAM]
---


## P-F 간격 (P-F interval)

```
정상 ────────── P ──────────────── F
                 (잠재 고장:         (기능 고장:
                  징후 감지 가능)     실제로 멈춤)
                 └──── P-F 간격 ────┘
```

- P (Potential failure) — 진동 증가, 온도 상승, 소음 등 징후가 감지되는 시점.
- F (Functional failure) — 실제로 기능을 잃는 시점.

경험 법칙: 조건 점검 주기 ≤ P-F 간격 / 2. 그래야 징후를 놓치지 않고 대응할 시간이 남는다. 예: 부품 진동 증가부터 고착까지 평균 8주라면 점검은 4주 이내.

P-F 간격은 Weibull이 아니라 실무 데이터(징후 감지 → 고장까지 걸린 시간)나 제조사·문헌 값으로 정한다. 그래서 CBM 주기와 시간기준 교체 주기는 완전히 다른 논리로 정해진다.

<figure class="kb-chart">
  <img src="/assets/charts/pf_interval.png" alt="P-F 간격과 조건 점검 주기 다이어그램 — 성능 저하 곡선 위 P(잠재고장 감지)에서 F(기능고장)까지 P-F 간격 28일, 점검 주기 P-F/2 = 14일 영역 표시" loading="lazy">
  <figcaption>성능 저하 곡선 위에서 징후가 감지되는 P와 기능고장 F를 표시한 예시. P-F 간격의 절반(P-F/2)마다 점검하면 징후를 놓치지 않고 대응할 시간이 남는다.</figcaption>
</figure>

## 비용 최적 교체 주기 (Age replacement model)

β>1인 부품은 일찍 바꿀수록 고장은 줄지만 교체 비용이 늘어난다. 그 균형점을 찾는다.

$$
C(T) = \frac{C_p R(T) + C_f (1 - R(T))}{\int_0^T R(t)\,dt}
$$

- $C_p$ : 예방 교체 비용
- $C_f$ : 고장 후 교체 비용 (정지 손실 포함)
- $T$ : 예방 교체 주기

예제: Weibull $\beta = 2.5$, $\eta = 400$일, $C_p = 1$, $C_f = 5$.

| 교체 주기 T | 단위 시간당 비용 |
|---|---:|
| 150일 | 0.00908 |
| 195일 (최적) | 0.00866 |
| 400일 | 0.01129 |
| 고장 날 때까지 사용 (RTF) | 0.01409 |

최적 주기 195일에서 그 사이 고장 날 확률은 약 15%다. RTF 대비 비용이 약 39% 줄어든다.

이 모델이 쓸모 있는 조건: $\beta>1$, $C_f>C_p$, 교체하면 새것처럼 회복. $\beta \le 1$이면 최적 $T$가 무한대(= RTF)로 나온다. 수학적으로도 "시간기준 교체 무효"가 나오는 셈이다.

실무 메모: 비용·정지 시간 데이터가 없으면 이 모델을 쓸 수 없다. 그럴 때는 B10을 출발점으로 쓰고, $C_f/C_p$ 비율만 현업과 합의해도 이 모델을 돌릴 수 있다.

```python
import numpy as np
from scipy.integrate import quad

beta, eta, Cp, Cf = 2.5, 400, 1.0, 5.0
R = lambda t: np.exp(-(t / eta) ** beta)

def cost_rate(T):
    return (Cp * R(T) + Cf * (1 - R(T))) / quad(R, 0, T)[0]

Ts = np.arange(50, 801, 5)
costs = [cost_rate(T) for T in Ts]
print(Ts[int(np.argmin(costs))])      # 195
```

## 가용도 (Availability)

$$
A_i = \frac{MTBF}{MTBF + MTTR}
$$

MTBF 200시간, MTTR 4시간이면 $A_i = 200/204 = 98.0\%$. 정지 시간 데이터가 있어야 계산할 수 있다.

## 직렬·병렬 신뢰도

| 구조 | 계산 | 예 (각 R = 0.95) |
|---|---|---|
| 직렬 (하나만 고장 나도 정지) | $R = R_1 \times R_2 \times \dots$ | 3개 직렬: 0.857 |
| 병렬 (모두 고장 나야 정지) | $R = 1 - (1-R_1)(1-R_2)\dots$ | 2개 병렬: 0.9975 |

제조·물류 라인은 대부분 직렬이다. 이송 구간 구간 하나가 멈추면 라인 전체가 멈춘다. 그래서 구간이 많을수록 개별 신뢰도가 높아야 한다. 3개 직렬 0.95³ = 0.857이면 전체 가용도가 개별보다 훨씬 낮아진다.

## RBD와 Fault Tree

- RBD (Reliability Block Diagram) — 시스템을 블록의 직렬·병렬 조합으로 그려 신뢰도를 계산.
- FTA (Fault Tree Analysis) — "라인 정지"라는 최상위 사건에서 AND/OR 게이트로 원인을 내려가며 분석.

FMEA가 아래에서 위로라면, FTA는 위에서 아래로 본다.


## 체크포인트

- [ ] P-F 간격의 출처(실무 징후 로그·제조사·문헌)를 적었나
- [ ] 조건 점검 주기가 P-F/2 이하인가
- [ ] 비용 모델의 $C_p$·$C_f$와 β>1 조건을 확인했나
- [ ] 최적 주기에서의 고장 확률을 같이 적었나
- [ ] 가용도에 MTTR이 들어가나
- [ ] 라인의 직렬·병렬 구조를 도식으로 확인했나

## 이어지는 곳

- 경쟁 위험·혼합 분포 → [[01-Weibull-심화-확률도-경쟁위험-혼합분포|01 Weibull 심화]]
- 센서 기반 조건 점검 → [[05-센서-신호처리-진동특징-FFT|AI & Automation · 05 센서 신호처리]]
- 경보 선행 시간 → [[07-PdM-경보-운영-피드백|AI & Automation · 07 PdM 경보 운영]]
