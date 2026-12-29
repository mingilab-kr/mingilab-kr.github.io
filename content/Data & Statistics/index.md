---
title: "Data & Statistics"
description: "확률·통계 기초와 데이터 품질·결측, 인과추론·실험설계 — 숫자가 어떤 가정 위에 있는지 남기는 Core 노트."
created: 2026-12-29
modified: 2026-12-29
---

# Data & Statistics · 데이터·통계·인과추론

숫자를 그대로 옮겨 적지 않는다. 이 값이 어떤 분포 가정 위에 있고, 어떤 빈칸을 추론으로 채웠고, "바꿨더니 줄었다"를 무엇으로 보이는지까지 남긴다.

<div class="kb-hub-grid">
  <div class="kb-hub-card kb-hub-card--teal">
    <span class="kb-hub-num">CHAPTER 01</span>
    <div class="kb-hub-title"><a href="/Data--and--Statistics/01-확률·통계-기초/">확률·통계 기초</a></div>
    <p class="kb-hub-desc">PDF/CDF/R(t)/h(t), MLE·중도절단, 신뢰구간·Bootstrap·Wilson, 가설검정·다중검정(BH), 건수 GLM, Bayesian, Python/SQL 패턴.</p>
    <span class="kb-hub-meta">7 Notes · 1권 1∼8장</span>
  </div>
  <div class="kb-hub-card kb-hub-card--teal">
    <span class="kb-hub-num">CHAPTER 02</span>
    <div class="kb-hub-title"><a href="/Data--and--Statistics/02-데이터-품질·결측/">데이터 품질·결측</a></div>
    <p class="kb-hub-desc">정비 데이터 결함 9종과 처리 원칙, MCAR·MAR·MNAR, 기록 관행 변화 탐지, record linkage, 규칙·대체·검증.</p>
    <span class="kb-hub-meta">7 Notes · 3권 1∼7장</span>
  </div>
  <div class="kb-hub-card kb-hub-card--teal">
    <span class="kb-hub-num">CHAPTER 03</span>
    <div class="kb-hub-title"><a href="/Data--and--Statistics/03-인과추론·실험설계/">인과추론·실험설계</a></div>
    <p class="kb-hub-desc">잠재 결과, DAG(교란·매개·충돌), DiD·ITS·SCCS, 매칭·성향점수, 실험 설계(검정력·표본 수).</p>
    <span class="kb-hub-meta">4 Notes · 5권 1∼7장</span>
  </div>
</div>

| 소분류 | 범위 | 핵심 질문 |
|---|---|---|
| [[Data & Statistics/01 확률·통계 기초/index|01 확률·통계 기초]] | 1권 1∼8장 | 이 숫자는 어떤 분포·추정·불확실성 위에 있나 |
| [[Data & Statistics/02 데이터 품질·결측/index|02 데이터 품질·결측]] | 3권 1∼7장 | 이 빈칸은 왜 생겼고, 채워도 되는 빈칸인가 |
| [[Data & Statistics/03 인과추론·실험설계/index|03 인과추론·실험설계]] | 5권 1∼7장 | 바꿨더니 정말 줄었나, 우연·교란과 어떻게 가르나 |

## 01 확률·통계 기초 — 1권 1∼8장

PDF/CDF/R(t)/h(t), 주요 분포(지수·Weibull·대수정규·포아송·음이항), MLE와 중도절단, 신뢰구간·Bootstrap·Wilson, 가설검정·다중검정(BH), 건수 GLM, Bayesian 기초, Python/SQL 패턴.

→ [[Data & Statistics/01 확률·통계 기초/index|01 확률·통계 기초 열기]]

## 02 데이터 품질·결측 — 3권 1∼7장

정비 데이터 결함 9종과 처리 원칙, MCAR·MAR·MNAR, 기록 관행 변화 탐지, record linkage, 규칙 기반 추론, 통계적 대체와 불확실성, 데이터 검증 자동화.

→ [[Data & Statistics/02 데이터 품질·결측/index|02 데이터 품질·결측 열기]]

## 03 인과추론·실험설계 — 5권 1∼7장

상관과 인과(교란·평균으로의 회귀·역인과), 잠재 결과, DAG(교란·매개·충돌), DiD·ITS·SCCS, 매칭·성향점수, 실험 설계(검정력·표본 수).

→ [[Data & Statistics/03 인과추론·실험설계/index|03 인과추론·실험설계 열기]]

## 세 소분류를 잇는 순서

1. **기초(1권)** — 분포를 고르고, 중도절단을 넣어 추정하고, 신뢰구간을 붙인다. 검정을 여러 번 하면 BH로 보정한다.
2. **품질(3권)** — 빈칸과 오기와 관행 변화를 먼저 정리하지 않으면 1권의 도구가 엉뚱한 데이터에 돌아간다.
3. **인과(5권)** — 전후 비교는 교란·평균회귀·역인과에 모두 취약하다. DAG로 교란을 찾고, DiD·ITS·SCCS·실험으로 옮긴다.

## 이어지는 곳

- 고장을 정의하고 처방을 고르는 기준 → [[Reliability Engineering/index|Reliability Engineering]]
- 정비 기록 NLP·ML·MLOps → [[AI & Automation/index|AI & Automation]]
