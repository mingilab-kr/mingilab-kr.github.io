---
title: "04 이상 감지 — EWMA·CUSUM·Isolation Forest"
description: "관리도 EWMA·CUSUM, 과분산 주의, Isolation Forest, Survival ML과 C-index. 4권 5장."
tags: [AnomalyDetection, EWMA, CUSUM, IsolationForest]
created: 2026-12-29
modified: 2026-12-29
---

# 04 이상 감지 — EWMA·CUSUM·Isolation Forest

4권 5장. "이번 달 고장이 비정상적으로 많은가?", "동종 대비 유독 많은 자산인가?", "여러 운영 지표의 조합이 이상한가?"에 답하는 도구들.

## 무엇을 감지하나

| 대상 | 질문 | 방법 |
|---|---|---|
| 설비 유형의 월별 고장률 | 이번 달 고장이 비정상적으로 많은가? | 관리도(EWMA, CUSUM), 음이항 기반 경계 |
| 자산별 누적 고장 | 동종 대비 유독 많은가? | 음이항·경험적 베이즈 bad actor |
| 다변량 운영 지표 | 여러 지표 조합이 이상한가? | Isolation Forest, Autoencoder |

## EWMA 관리도

최근 값에 더 큰 가중치를 둔 이동평균이다. 작은 지속적 변화를 잘 잡는다.

$$
z_t = \lambda x_t + (1-\lambda) z_{t-1} \qquad (\lambda: 0.1 \sim 0.3)
$$

$$
\text{관리 한계} = \mu \pm L\,\sigma\sqrt{\frac{\lambda}{2-\lambda}} \qquad (L \approx 2.7 \sim 3)
$$

$z_t$가 한계를 벗어나면 경보.

주의: 고장 건수는 과분산이 있어서 포아송 기준 한계는 경보가 너무 잦다. 음이항 분산(1권 6장)을 쓰거나, 과거 데이터에서 한계를 정한다.

## CUSUM

기준값에서 벗어난 양을 누적해 작은 지속적 변화를 감지한다.

$$
S_t = \max\bigl(0,\ S_{t-1} + (x_t - \mu_0 - k)\bigr)
$$

$S_t$가 결정 한계 $h$를 넘으면 경보. $k$는 허용 여유(보통 감지하려는 변화의 절반). 기록 관행 변화 탐지에 쓰던 CUSUM(3권)과 같은 도구인데, 여기서는 고장 건수·비율의 이상을 감시한다.

```python
import numpy as np

def ewma_limits(x, lam=0.2, L=3.0):
    mu, sigma = np.mean(x), np.std(x, ddof=1)
    z = x[0]
    out = []
    for v in x:
        z = lam * v + (1 - lam) * z
        out.append(z)
    half = L * sigma * np.sqrt(lam / (2 - lam))
    return np.array(out), mu - half, mu + half
```

## Isolation Forest

데이터를 무작위로 자르는 나무를 많이 만들면, 이상한 점은 적은 횟수의 자르기만으로 고립된다. 고립에 필요한 평균 깊이가 짧을수록 이상 점수가 높다. 라벨이 필요 없고 다변량에 강하다.

```python
from sklearn.ensemble import IsolationForest

iso = IsolationForest(contamination=0.02, random_state=0).fit(X)   # 상위 2%를 이상으로
score = -iso.score_samples(X)                                     # 클수록 이상
df["anomaly"] = iso.predict(X) == -1
```

## Survival ML (참고)

| 방법 | 특징 |
|---|---|
| Random Survival Forest | 나무 모델로 생존곡선을 예측, 비선형·상호작용 자동 반영 |
| Gradient Boosting (Cox·AFT 목적함수) | XGBoost 등에서 생존 목적함수 지원 |
| DeepSurv | 신경망 Cox 모델 |

평가 지표: **C-index**(위험이 높다고 예측한 쪽이 실제로 먼저 고장 나는 비율, 0.5 = 무작위, 1 = 완벽), **Integrated Brier score**(시간별 예측 오차).

실무 조언: 정비 기록만으로는 Cox·Weibull 대비 ML의 이득이 작은 경우가 많다. 공변량이 많고 관계가 복잡할 때 쓰고, 반드시 Cox와 C-index로 비교한다.

## 자주 하는 실수

- **과분산을 무시한 포아송 한계를 쓰기.** 경보가 너무 잦아 현장이 무시한다.
- **EWMA의 $\lambda$를 데이터 길이와 무관하게 고정하기.** 변화 감지 속도와 노이즈 민감도가 바뀐다.
- **Isolation Forest의 `contamination`을 근거 없이 정하기.** 과거 라벨·검수 결과로 정한다.
- **ML 모델을 Cox와 비교하지 않고 "더 좋다"고 말하기.** C-index로 같은 데이터에서 비교한다.

## 체크포인트

- [ ] 감지 대상(고장률·자산·다변량)에 맞는 도구를 골랐나
- [ ] 한계를 과분산 반영해 정했나
- [ ] 경보 한계·contamination의 근거를 적었나
- [ ] 배치 모델이면 Cox·Weibull과 C-index로 비교했나

## 이어지는 곳

- 건수 모델·과분산 → [[05-건수모델-포아송-음이항-GLM|Data & Statistics · 05 건수 모델]]
- 경험적 베이즈 bad actor → [[03-계층Bayesian-경험적베이즈|03 계층 Bayesian · 경험적 베이즈]]
- 경보 운영 → [[07-PdM-경보-운영-피드백|07 PdM 경보 운영]]
