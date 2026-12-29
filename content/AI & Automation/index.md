---
title: "AI & Automation"
description: "정비기록 NLP·LLM, 신뢰성 ML·PdM·DL, Data Product·MLOps — 분석을 현장이 쓰는 도구로 만드는 Core 노트."
created: 2026-12-29
modified: 2026-12-29
---

# AI & Automation · ML·NLP·MLOps

모델을 띄우는 것에서 끝내지 않는다. 라벨이 적어도 돌아가는 분류, 센서 신호에서 고장을 읽는 법, 그 결과를 현장이 매일 여는 화면과 재실행 체계까지 묶는다.

<div class="kb-hub-grid">
  <div class="kb-hub-card kb-hub-card--indigo">
    <span class="kb-hub-num">CHAPTER 01</span>
    <div class="kb-hub-title"><a href="/AI--and--Automation/01-정비기록-NLP·LLM/">정비기록 NLP·LLM</a></div>
    <p class="kb-hub-desc">Weak supervision·Active learning, 전처리·표현(TF-IDF·임베딩), 규칙 → Transformer → LLM 단계별 분류, 정밀도·재현율·kappa.</p>
    <span class="kb-hub-meta">4 Notes · 3권 8∼11장</span>
  </div>
  <div class="kb-hub-card kb-hub-card--indigo">
    <span class="kb-hub-num">CHAPTER 02</span>
    <div class="kb-hub-title"><a href="/AI--and--Automation/02-신뢰성-ML·PdM·DL/">신뢰성 ML·PdM·DL</a></div>
    <p class="kb-hub-desc">Kaplan-Meier·Log-rank, Cox 비례위험, Frailty·AFT, 계층 Bayesian, 이상감지, 신호처리, DL·RUL, 경보 운영.</p>
    <span class="kb-hub-meta">7 Notes · 4권 1∼10장</span>
  </div>
  <div class="kb-hub-card kb-hub-card--indigo">
    <span class="kb-hub-num">CHAPTER 03</span>
    <div class="kb-hub-title"><a href="/AI--and--Automation/03-Data-Product·MLOps/">Data Product·MLOps</a></div>
    <p class="kb-hub-desc">원천→정제→분석 마트 3계층, Data Product·의사결정 도구, 드리프트·PSI, 재실행·모니터링·피드백 루프.</p>
    <span class="kb-hub-meta">3 Notes · 5권 8∼10장</span>
  </div>
</div>

| 소분류 | 범위 | 핵심 질문 |
|---|---|---|
| [[AI & Automation/01 정비기록 NLP·LLM/index|01 정비기록 NLP·LLM]] | 3권 8∼11장 | 텍스트로 적힌 정비 기록에서 고장 부위·원인을 얼마나 믿을 만하게 뽑나 |
| [[AI & Automation/02 신뢰성 ML·PdM·DL/index|02 신뢰성 ML·PdM·DL]] | 4권 1∼10장 | 어떤 조건에서 고장 위험이 커지고, 지금 이상한가, 얼마나 남았나 |
| [[AI & Automation/03 Data Product·MLOps/index|03 Data Product·MLOps]] | 5권 8∼10장 | 분석을 반복 가능한 구조와 현장이 쓰는 도구로 어떻게 유지하나 |

## 01 정비기록 NLP·LLM — 3권 8∼11장

Weak supervision과 active learning, 정비 텍스트 전처리·표현(TF-IDF·임베딩), 규칙 → ML → Transformer → LLM 단계별 분류 전략, 정밀도·재현율·Cohen's kappa.

→ [[AI & Automation/01 정비기록 NLP·LLM/index|01 정비기록 NLP·LLM 열기]]

## 02 신뢰성 ML·PdM·DL — 4권 1∼10장

Kaplan-Meier·Log-rank, Cox 비례위험, 재발 사건(Frailty·AFT), 계층 Bayesian·경험적 베이즈, 이상감지(EWMA·CUSUM·Isolation Forest), 진동 특징(RMS·첨도·BPFO/BPFI), 전통 ML·DL for PdM·RUL·경보 운영.

→ [[AI & Automation/02 신뢰성 ML·PdM·DL/index|02 신뢰성 ML·PdM·DL 열기]]

## 03 Data Product·MLOps — 5권 8∼10장

원천→정제→분석 마트 3계층, 차원·사실 테이블, 사용자별 Data Product, what-if 도구, 데이터·개념 drift와 PSI, 재실행·모니터링·피드백 루프.

→ [[AI & Automation/03 Data Product·MLOps/index|03 Data Product·MLOps 열기]]

## 앞과 뒤를 잇는 원칙

1. **같은 평가셋으로 비교한다.** 규칙 → TF-IDF → 임베딩 → Transformer → LLM으로 올라가도, 아래 단계보다 얼마나 나은지 숫자로 보여야 한다.
2. **라벨이 적으면 라벨을 더 효율적으로 쓴다.** weak supervision, active learning, 경험적 베이즈, 계층 Bayesian.
3. **경보는 정밀도부터.** 오경보가 많으면 현장이 경보를 무시한다. WO 마감 피드백이 없으면 PdM은 개선되지 않는다.
4. **운영에서 썩지 않게 한다.** 드리프트 감지, 정기 재실행, 버전·문서·피드백 루프.

## 이어지는 곳

- 데이터 품질·결측 전처리 → [[Data & Statistics/02 데이터 품질·결측/index|Data & Statistics · 02 데이터 품질·결측]]
- 인과·실험 설계 → [[Data & Statistics/03 인과추론·실험설계/index|Data & Statistics · 03 인과추론·실험설계]]
- 개인 실험 기록 → [[Side Lab/index|Side Lab]]
