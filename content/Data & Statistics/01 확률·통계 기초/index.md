---
title: "01 확률·통계 기초"
description: "1권 1∼8장 — PDF/CDF/R(t)/h(t), 주요 분포, MLE·중도절단, 신뢰구간·Bootstrap·Wilson, 가설검정·다중검정, 건수 GLM, Bayesian 기초, Python/SQL."
created: 2026-12-29
modified: 2026-12-29
---

# 01 확률·통계 기초

1권 1∼8장. 신뢰성 분석의 언어 — "언제, 얼마나 자주 고장 나는가"를 숫자로 표현하고, 그 숫자를 얼마나 믿을 수 있는지 말하는 도구를 깐다.

## 노트

| 노트 | 원문 장 | 다루는 것 |
|---|---|---|
| [[01-분포와-위험함수-PDF-CDF-R-h|01 분포와 위험함수 (PDF·CDF·R·h)]] | 1권 1장 | PDF/CDF/R(t)/h(t), 지수·Weibull·대수정규·포아송·음이항, Weibull h(t) 손 계산 |
| [[02-MLE-중도절단|02 MLE와 중도절단]] | 1권 2장 | 우도·로그우도, 우측·구간 중도절단, 좌측 절단, 지수·Weibull 예제, MLE 코드 |
| [[03-신뢰구간-Bootstrap-Wilson|03 신뢰구간 · Bootstrap · Wilson]] | 1권 3장 | 신뢰구간 해석, bootstrap, cluster bootstrap, Wilson 구간 |
| [[04-가설검정-다중검정-BH|04 가설검정 · 다중검정(BH)]] | 1권 4∼5장 | 이항 검정 예, p값 오해, 검정력, Bonferroni·Benjamini–Hochberg |
| [[05-건수모델-포아송-음이항-GLM|05 건수 모델 — 포아송·음이항·GLM]] | 1권 6장 | 과분산, 음이항, 노출·offset, rate ratio, bad actor 판정 |
| [[06-Bayesian-기초-축소-신용구간|06 Bayesian 기초 — 축소·신용구간]] | 1권 7장 | 사후분포, Beta–Binomial, 축소, 계층 모델 미리보기, 신용구간 |
| [[07-Python-SQL-핵심-패턴|07 Python·SQL 핵심 패턴]] | 1권 8장 | 라이브러리, TBF 계산(pandas·SQL window), 재현 가능한 분석 습관 |

## 한 판 요약 — 분포에서 판단까지

```mermaid
flowchart TD
  A["고장 시간·건수 데이터"] --> B{"시간(수명)인가,<br/>건수인가?"}
  B -- "시간" --> C["PDF / CDF / R(t) / h(t)<br/>Weibull·지수·대수정규"]
  C --> D["MLE + 중도절단<br/>(고장은 log f, 중도절단은 log R)"]
  D --> E["신뢰구간<br/>Bootstrap·cluster·Wilson"]
  E --> F["판단: β의 90% 하한 > 1?<br/>B10·MTTF는 얼마인가?"]
  B -- "건수" --> G{"분산 / 평균 > 1?"}
  G -- "아니오" --> H["포아송"]
  G -- "예" --> I["음이항 (NB)"]
  H --> J["GLM + log(노출) offset<br/>계수 → rate ratio"]
  I --> J
  J --> K["Bootstrap·BH 다중검정·Bayesian<br/>으로 판정을 보수적으로"]
```

## 이 소분류에서 먼저 잡을 것

- **평균만 보지 않는다.** MTTF가 같아도 β가 다르면 전략이 정반대다. β<1이면 새 부품이 더 위험하다.
- **η는 평균 수명이 아니다.** 63.2% 고장 시점이다. MTTF는 $\eta \cdot \Gamma(1+1/\beta)$.
- **중도절단을 버리지 않는다.** 살아남은 것을 버리면 수명이 짧게 추정된다.
- **구간이 1을 포함하면 β>1이라고 단정하지 않는다.**
- **검정을 여러 번 하면 보정한다.** 0.05로 20개 모드를 따로 검정하면 차이가 없어도 평균 1개는 유의하게 나온다.

## 체크리스트

- [ ] 분포를 고른 이유를 한 줄로 말할 수 있나
- [ ] 고장 시간과 중도절단 시간을 나눠 로그우도에 넣었나
- [ ] 최적화가 수렴했는지(`res.success`) 확인했나
- [ ] 신뢰구간을 추정값에 붙였나
- [ ] 검정 전에 검정 수와 보정 방법(BH)을 정했나
- [ ] 건수 모델에 노출 offset을 넣었나
- [ ] 사전분포를 데이터 보기 전에 정했나

## 이어지는 곳

- 고장 모드·수명 심화 → [[Reliability Engineering/02 수명·정비주기/index|Reliability Engineering · 02 수명·정비주기]]
- 빈칸·결측 처리 → [[Data & Statistics/02 데이터 품질·결측/index|02 데이터 품질·결측]]
