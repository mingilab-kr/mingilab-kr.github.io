---
title: "03 야구 시뮬레이션"
description: "Baseball Analytics · Sabermetrics — Plate-Appearance Markov Model, League Translation Factor, Matchup Prediction."
---

Baseball Analytics · Sabermetrics 관점에서 MLB 투수 1명과 KBO 타자 1명의 한 타석(Plate Appearance)을 확률 모델로 다룬다. 단일 타석의 결과 확률을 추정하는 데서 끝나지 않고, 투수 유형(구속·구종·무브먼트·릴리스)과 타자 유형(손·삼진 성향·타구 분포·코스 대응)의 상호작용을 예측하는 Matchup Prediction으로 확장한다. 이 트랙의 목적은 특정 투수 유형에 유리한 타자 유형, 특정 타자에게 효과적인 투수 유형을 가려내는 매치업 최적화(Matchup Optimization) 모델이다.

## 12카운트 실측 대시보드

표본 투수 정규시즌 3,814구(좌/우 타자 분리)를 12개 볼카운트로 나눠 집계한 실측값이다. 차트를 누르면 [[야구-한타석-확률모델-로직|한 타석 확률 모델 로직]]으로 이어진다.

<div class="kb-kpi-strip">
  <div class="kb-kpi kb-kpi--navy">
    <span class="kb-kpi-label">표본 투구</span>
    <span class="kb-kpi-value">3,814구</span>
    <span class="kb-kpi-sub">정규시즌 실측 집계</span>
  </div>
  <div class="kb-kpi kb-kpi--teal">
    <span class="kb-kpi-label">카운트 셀</span>
    <span class="kb-kpi-value">24개</span>
    <span class="kb-kpi-sub">12카운트 × 좌/우 타자</span>
  </div>
  <div class="kb-kpi kb-kpi--orange">
    <span class="kb-kpi-label">최고 스윙률</span>
    <span class="kb-kpi-value">70.4%</span>
    <span class="kb-kpi-sub">3-2 · 우타자</span>
  </div>
  <div class="kb-kpi kb-kpi--purple">
    <span class="kb-kpi-label">최고 헛스윙률</span>
    <span class="kb-kpi-value">48.6%</span>
    <span class="kb-kpi-sub">0-1 · 좌타자 (스윙 중)</span>
  </div>
</div>

<div class="kb-dash-grid">
  <a class="kb-dash-card" href="/Side-Lab/03-야구-시뮬레이션/야구-한타석-확률모델-로직">
    <span class="kb-dash-thumb"><img src="/assets/charts/pitch_mix_12count_lhh.png" alt="12카운트 구종 배분 — 좌타자 상대 미리보기" loading="lazy"></span>
    <span class="kb-dash-body">
      <span class="kb-dash-tag">Pitch Mix · LHH</span>
      <span class="kb-dash-title">12카운트 구종 배분 — 좌타자</span>
      <span class="kb-dash-desc">0-0~3-2 누적 막대 · FF·FC·SL·CU·CH·SI</span>
    </span>
  </a>
  <a class="kb-dash-card" href="/Side-Lab/03-야구-시뮬레이션/야구-한타석-확률모델-로직">
    <span class="kb-dash-thumb"><img src="/assets/charts/pitch_mix_12count_rhh.png" alt="12카운트 구종 배분 — 우타자 상대 미리보기" loading="lazy"></span>
    <span class="kb-dash-body">
      <span class="kb-dash-tag">Pitch Mix · RHH</span>
      <span class="kb-dash-title">12카운트 구종 배분 — 우타자</span>
      <span class="kb-dash-desc">슬라이더·커브 비중이 카운트마다 다르게 움직인다</span>
    </span>
  </a>
  <a class="kb-dash-card" href="/Side-Lab/03-야구-시뮬레이션/야구-한타석-확률모델-로직">
    <span class="kb-dash-thumb"><img src="/assets/charts/count_zone_swing_heatmap.png" alt="12카운트 존 진입률·스윙률·헛스윙률 히트맵 미리보기" loading="lazy"></span>
    <span class="kb-dash-body">
      <span class="kb-dash-tag">Heatmap</span>
      <span class="kb-dash-title">존 진입률 · 스윙률 · 헛스윙률</span>
      <span class="kb-dash-desc">4×3 볼카운트 그리드 3패널 × 좌/우 타자</span>
    </span>
  </a>
  <a class="kb-dash-card" href="/Side-Lab/03-야구-시뮬레이션/야구-한타석-확률모델-로직">
    <span class="kb-dash-thumb"><img src="/assets/charts/count_ff_delta.png" alt="속구 비율과 존 진입률 산점도 미리보기" loading="lazy"></span>
    <span class="kb-dash-body">
      <span class="kb-dash-tag">Scatter</span>
      <span class="kb-dash-title">유리 카운트 vs 2스트라이크</span>
      <span class="kb-dash-desc">속구(FF) 비율 × 존 진입률 · n 가중 평균</span>
    </span>
  </a>
</div>

## 핵심 용어

| 용어 | 의미 |
|---|---|
| Plate-Appearance Markov Model | 볼카운트 상태 전이로 타석 결말(삼진·범타·안타·볼넷) 확률을 계산하는 마르코프 모델 |
| Count-State Transition | $(b,k)$ 카운트 상태에서 공 하나의 결과에 따라 다음 상태로 이동하는 전이 구조 |
| Platoon / Pitch-Type Split | 좌우 타자 손별·구종별로 분리된 투수 성적과 매치업 |
| League Translation Factor | KBO 지표를 MLB 스케일로 옮기는 보정 계수 (삼진율 1.52배) |
| Sabermetrics | 실측 기록 기반 야구 계량 분석 |
| Matchup Prediction / Optimization | 투수 유형 × 타자 유형의 상성을 예측하고 최적 매치업을 고르는 것 |

## 노트

- [[야구-한타석-확률모델-로직|Plate-Appearance Markov Model — 한 타석 확률 모델]] — 시드 단일 추첨, 12카운트 M(b,s,k), Platoon/Pitch-Type Split, 타석 결말 마르코프 계산
- [[KBO-MLB-삼진보정-및-타구물리|League Translation Factor — KBO→MLB 삼진 보정과 타구 물리]] — 1.52배 산출 근거와 불확실성, 민감도 분석, 무보정 1.0배 관점, Batted-Ball Physics
- [[Weibull-x-Baseball-Analytics|Weibull × Baseball Analytics — 생존분석의 야구 적용]] — 무부상·복귀·커리어·투수 교체(TTO)·슬럼프에 형상모수(β)·중도절단·경쟁 위험 대응

## 핵심 원칙

1. 통계·확률·결말 불가침 — 확률 계산과 추첨은 모델이 하고, 그래픽 렌더링은 받은 값을 그대로 그린다. 값이 없으면 비워 둔다.
2. 가정과 실측 분리 — 추정치를 실측처럼 쓰지 않는다. 표본이 작으면 표본 수를 같이 적는다.
