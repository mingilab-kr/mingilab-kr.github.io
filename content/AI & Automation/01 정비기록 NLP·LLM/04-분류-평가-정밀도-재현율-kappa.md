---
title: "04 분류 평가 — 정밀도·재현율·kappa"
description: "혼동 행렬, 정밀도·재현율·F1, macro·weighted, Cohen's kappa와 Landis & Koch 기준, 평가 절차. 3권 11장."
tags: [NLP, Evaluation, Kappa]
created: 2026-12-29
modified: 2026-12-29
---

# 04 분류 평가 — 정밀도·재현율·kappa

3권 11장. "정확도 90%" 하나로는 분류기가 얼마나 맞는지 알 수 없다. 어떤 오류가 더 비싼지에 따라 지표를 고르고, 사람끼리의 일치도를 먼저 재서 현실적인 상한을 안다.

## 혼동 행렬과 기본 지표 — Part = "Belt"인지 예측

| | 실제 Belt | 실제 Belt 아님 |
|---|---:|---:|
| 예측 Belt | TP = 40 | FP = 10 |
| 예측 Belt 아님 | FN = 20 | TN |

$$
\text{정밀도 Precision} = \frac{TP}{TP+FP} = \frac{40}{50} = 0.80
$$

$$
\text{재현율 Recall} = \frac{TP}{TP+FN} = \frac{40}{60} = 0.67
$$

$$
F_1 = \frac{2PR}{P+R} = 0.73
$$

- 정밀도: "Belt라고 한 것 중 맞은 비율"
- 재현율: "실제 Belt 중 찾아낸 비율"
- F1: 두 지표의 조화평균

## 어떤 지표가 중요한가 — 분석 목적에 따라 다르다

- **Weibull 분석용 데이터** — 정밀도가 중요. 잘못 들어간 건이 수명을 왜곡한다.
- **고장 건수 Pareto** — 재현율도 중요. 빠지면 건수가 과소평가된다.
- **여러 클래스** — 클래스별 지표를 먼저 보고, 요약은 **macro 평균**(클래스별 평균, 작은 클래스도 동등)과 **weighted 평균**(건수 가중)을 함께 본다. 정확도(accuracy) 하나만 보면 큰 클래스에 가려 작은 클래스의 실패가 안 보인다.

## Cohen's kappa — 사람끼리 얼마나 일치하나

담당자 두 명이 같은 10건을 분류했다.

| 건 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | 벨트 | 벨트 | 센서 | 롤러 | 센서 | 벨트 | 롤러 | 센서 | 벨트 | 센서 |
| B | 벨트 | 센서 | 센서 | 롤러 | 센서 | 벨트 | 벨트 | 센서 | 벨트 | 롤러 |

- 관측 일치율 $p_o = 7/10 = 0.70$
- 우연 일치율 $p_e = \sum (\text{A의 범주 비율} \times \text{B의 범주 비율}) = 0.4 \times 0.4 + 0.4 \times 0.4 + 0.2 \times 0.2 = 0.36$
- $\kappa = (p_o - p_e)/(1 - p_e) = (0.70 - 0.36)/0.64 = 0.53$

| kappa | 해석 (Landis & Koch 기준) |
|---|---|
| < 0.20 | 낮음 |
| 0.21 ∼ 0.40 | 보통 이하 |
| 0.41 ∼ 0.60 | 중간 |
| 0.61 ∼ 0.80 | 상당히 높음 |
| > 0.80 | 거의 완전 |

**핵심:** 사람끼리 kappa가 0.53이면, 모델이 그보다 훨씬 높을 수는 없다. 사람 간 일치도가 모델 성능의 현실적 상한이다. 일치도가 낮으면 모델보다 **분류 기준(정의서)을 먼저 고친다.**

```python
from sklearn.metrics import cohen_kappa_score, classification_report

print(cohen_kappa_score(labels_A, labels_B))                    # 0.53
print(classification_report(y_true, y_pred, digits=2, zero_division=0))
```

## 평가 절차

1. 추론 결과 전체에서 **층화 무작위 표본 300건**을 뽑는다.
2. 담당자 2명이 **독립적으로** 라벨링한다(원문만 보고, 모델 결과는 숨김).
3. 두 사람의 kappa를 계산하고, 불일치 건은 함께 논의해 최종 정답을 정한다.
4. 규칙 / TF-IDF / LLM의 결과를 최종 정답과 비교한다(클래스별 P·R·F1).
5. 오분류 패턴을 보고 사전·규칙·프롬프트를 고친다.

```python
from sklearn.model_selection import train_test_split

# 층화 표본: 범주별로 비율을 유지한 300건
_, sample_idx = train_test_split(
    np.arange(len(df)), test_size=300, stratify=df["part_rule"], random_state=7)
review = df.iloc[np.sort(sample_idx)].copy()
review["label_A"] = None
review["label_B"] = None      # 두 사람이 독립 라벨링 후 불일치 합의
```

## 자주 하는 실수

- **정확도 하나만 보기.** 큰 클래스가 작은 클래스를 가린다.
- **사람 간 kappa를 안 재기.** 기준 자체가 흔들리면 모델 성능 논의가 의미 없다.
- **모델 결과를 보여주고 라벨링하게 하기.** 모델에 끌려간다 → 원문만 보여준다.
- **불일치 건을 따로 합의하지 않기.** 최종 정답이 없으면 평가 기준이 매번 바뀐다.
- **평가 표본을 무작위만 뽑기.** 작은 범주가 표본에서 빠진다 → 층화.

## 체크포인트

- [ ] 클래스별 P·R·F1과 macro·weighted 평균을 봤나
- [ ] 목적(수명 분석 vs Pareto)에 맞는 지표를 골랐나
- [ ] 담당자 2인의 kappa를 먼저 쟀나
- [ ] 불일치 건 합의로 최종 정답을 만들었나
- [ ] 평가 표본의 층화·무작위 방식을 적었나
- [ ] 오분류 패턴을 사전·규칙·프롬프트에 반영했나

## 이어지는 곳

- 단계별 분류 전략 → [[03-규칙에서-Transformer-LLM까지|03 규칙에서 Transformer·LLM까지]]
- 약한 지도학습 → [[01-Weak-supervision-Active-learning|01 Weak supervision · Active learning]]
- 데이터 검증 → [[07-데이터-검증-자동화|Data & Statistics · 07 데이터 검증 자동화]]
