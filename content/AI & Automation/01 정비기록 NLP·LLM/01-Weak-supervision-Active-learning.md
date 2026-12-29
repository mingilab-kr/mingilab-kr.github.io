---
title: "01 Weak supervision · Active learning"
description: "라벨링 함수와 라벨 모델, 불확실한 건만 묻는 능동 학습, 검수 표본 설계. 3권 8장."
tags: [NLP, WeakSupervision, ActiveLearning]
---

# 01 Weak supervision · Active learning


## Weak supervision (약한 지도학습)

정답 대신 불완전한 규칙 여러 개(labeling function)를 만들고, 그 규칙들의 투표를 확률적으로 합쳐 학습 데이터를 만든다(Snorkel 방식).

```
LF1: 노트 '원인'에 "부품" 있음            → Part = Bearing
LF2: 마감코드 문제 = CONVEYOR & 조치 = 교체 & 부품출고에 벨트 → Part = Belt
LF3: 설명에 "사행"                          → Part = Belt
LF4: 노트에 "씰"                            → Part = Mechanical Seal
LF5: 노트에 "센서"                          → Part = Sensor
```

라벨 모델은 규칙끼리 얼마나 자주 일치·충돌하는지로 각 규칙의 정확도를 추정하고, 행마다 확률 라벨을 생성한다. "규칙 여러 개 + 우선순위"에서 "규칙 여러 개 + 확률적 결합"으로 바꾸는 것이다.

```python
# 개념 예시: 규칙별 투표 행렬 → 라벨 모델로 확률 라벨
# (실제로는 Snorkel의 LabelModel을 쓰는 편이 낫다)
votes = pd.DataFrame({
    "bearing": lf_bearing,       # 1 / 0 / -1(기권)
    "belt": lf_belt,
    "seal": lf_seal,
    "sensor": lf_sensor,
})
# 행별로 가장 많은 양성 투표를 받은 범주를 확률과 함께 soft label로 저장
```

## Active learning (능동 학습)

모델이 가장 헷갈리는 건만 사람에게 물어본다.

1. 작은 라벨셋(예: 100건)으로 모델을 학습한다.
2. 라벨 없는 데이터 전체에 예측하고, 확신이 낮은 건(예측 확률이 0.5 근처)을 고른다.
3. 그 건만 담당자가 라벨링한다(예: 50건).
4. 다시 학습한다. 2∼4를 반복한다.

무작위로 뽑아 라벨링하는 것보다 같은 공수로 정확도가 더 빨리 오른다.

```python
proba = model.predict_proba(X_unlabeled).max(axis=1)
uncertain = X_unlabeled.iloc[np.argsort(proba)[:50]]     # 확신이 낮은 50건
```

## 검수 표본 설계

| 목적 | 표본 방식 |
|---|---|
| 전체 정확도 추정 | 단순 무작위 표본 (예: 300건) |
| 범주별 정확도 | 층화 표본 (범주별 최소 20∼30건) |
| 모델 개선 | Active learning (불확실한 건 우선) |

세 목적을 한 표본으로 다 하려면 안 된다. 전체 정확도용 무작위 표본과 소수 범주 보강용 층화 표본을 따로 뽑는다.


## 체크포인트

- [ ] 라벨링 함수가 각각 어느 범주에 투표하는지 표로 정리했나
- [ ] 규칙 간 일치·충돌을 확인했나
- [ ] Active learning으로 불확실한 건을 우선 라벨링했나
- [ ] 평가용 표본(무작위·층화)을 라벨링 과정과 분리했나

## 이어지는 곳

- 규칙 기반 추론 → [[05-규칙기반-추론-토큰-사전|Data & Statistics · 05 규칙 기반 추론]]
- 표현·분류 → [[02-정비텍스트-전처리-표현-TFIDF|02 정비 텍스트 전처리·표현]]
- 평가 → [[04-분류-평가-정밀도-재현율-kappa|04 분류 평가 — 정밀도·재현율·kappa]]
