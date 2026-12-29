---
title: "03 야구 시뮬레이션"
description: "Baseball Analytics · Sabermetrics — Plate-Appearance Markov Model, League Translation Factor, Matchup Prediction."
---

**Baseball Analytics · Sabermetrics** 관점에서 MLB 투수 1명과 KBO 타자 1명의 한 타석(Plate Appearance)을 확률 모델로 다룬다. 단일 타석의 결과 확률을 추정하는 데서 끝나지 않고, 투수 유형(구속·구종·무브먼트·릴리스)과 타자 유형(손·삼진 성향·타구 분포·코스 대응)의 상호작용을 예측하는 **Matchup Prediction**으로 확장한다.

**결론** — 이 트랙은 특정 투수 유형(구속·구종·무브먼트·릴리스)에 어떤 유형의 타자가 유리한지, 반대로 특정 타자에게 어떤 투수 유형이 가장 효과적인지를 예측하는 **매치업 최적화(Matchup Optimization) 모델**이다.

## 핵심 용어

| 용어 | 의미 |
|---|---|
| **Plate-Appearance Markov Model** | 볼카운트 상태 전이로 타석 결말(삼진·범타·안타·볼넷) 확률을 계산하는 마르코프 모델 |
| **Count-State Transition** | $(b,k)$ 카운트 상태에서 공 하나의 결과에 따라 다음 상태로 이동하는 전이 구조 |
| **Platoon / Pitch-Type Split** | 좌우 타자 손별·구종별로 분리된 투수 성적과 매치업 |
| **League Translation Factor** | KBO 지표를 MLB 스케일로 옮기는 보정 계수 (삼진율 1.52배) |
| **Sabermetrics** | 실측 기록 기반 야구 계량 분석 |
| **Matchup Prediction / Optimization** | 투수 유형 × 타자 유형의 상성을 예측하고 최적 매치업을 고르는 것 |

## 노트

- [[야구-한타석-확률모델-로직|Plate-Appearance Markov Model — 한 타석 확률 모델]] — 시드 단일 추첨, Platoon/Pitch-Type Split, Count-State Transition, 타석 결말 마르코프 계산
- [[KBO-MLB-삼진보정-및-타구물리|League Translation Factor — KBO→MLB 삼진 보정과 타구 물리]] — 1.52배 산출 근거와 불확실성, 민감도 분석, 무보정 1.0배 관점, Batted-Ball Physics
- [[Weibull-x-Baseball-Analytics|Weibull × Baseball Analytics — 생존분석의 야구 적용]] — 무부상·복귀·커리어·투수 교체(TTO)·슬럼프에 형상모수(β)·중도절단·경쟁 위험 대응

## 핵심 원칙

1. **통계·확률·결말 불가침** — 확률 계산과 추첨은 모델이 하고, 그래픽 렌더링은 받은 값을 그대로 그린다. 값이 없으면 비워 둔다.
2. **가정과 실측 분리** — 추정치를 실측처럼 쓰지 않는다. 표본이 작으면 표본 수를 같이 적는다.
