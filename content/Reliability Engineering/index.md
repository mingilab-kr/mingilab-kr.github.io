---
title: "Reliability Engineering"
description: "고장 정의·기준(1∼4장)과 수명·주기 판단(5∼8장) — 신뢰성 공학 Core 노트."
---

# Reliability Engineering · 신뢰성 공학

<div class="kb-hub-grid">
  <div class="kb-hub-card kb-hub-card--navy">
    <span class="kb-hub-num">CHAPTER 01</span>
    <div class="kb-hub-title"><a href="/Reliability-Engineering/01-Core-개념·기준/">Core 개념·기준</a></div>
    <p class="kb-hub-desc">수리불가/수리가능, 고장 3계층, Nowlan &amp; Heap 6패턴, FMEA·FMECA(RPN vs AP), RCM 결정 로직, ISO 14224·마감코드.</p>
    <span class="kb-hub-meta">3 Notes · 2권 1∼4장</span>
  </div>
  <div class="kb-hub-card kb-hub-card--navy">
    <span class="kb-hub-num">CHAPTER 02</span>
    <div class="kb-hub-title"><a href="/Reliability-Engineering/02-수명·정비주기/">수명·정비주기</a></div>
    <p class="kb-hub-desc">Weibull 확률도·경쟁 위험·혼합 분포, HPP·NHPP·재생·GRP, P-F 간격·비용 모델, RAM·RBD·FTA.</p>
    <span class="kb-hub-meta">3 Notes · 2권 5∼8장</span>
  </div>
</div>

| 소분류 | 범위 | 핵심 질문 |
|---|---|---|
| [[Reliability Engineering/01 Core 개념·기준/index|01 Core 개념·기준]] | 2권 1∼4장 | 무엇을 고장으로 부르고, 어떤 원인에 어떤 처방을 고를 것인가 |
| [[Reliability Engineering/02 수명·정비주기/index|02 수명·정비주기]] | 2권 5∼8장 | 이 부품은 얼마나 사는가, 이 시스템은 점점 잦아지는가, 주기는 어떻게 정하나 |

## 핵심 기준

1. **수리 불가/가능을 섞지 않는다.** 부품 수명(Weibull)과 시스템 고장 추세(NHPP)는 질문이 다르다.
2. **모드를 섞어 β를 뽑지 않는다.** 서로 다른 모드를 합치면 β가 1 근처로 평균이 난다.
3. **β나 고장 강도만 보고 처방을 정하지 않는다.** 영향(안전·환경·운영·비용)이 먼저다.
4. **데이터 표준을 같이 제안한다.** 분석 결과보다 필수 입력 필드를 정하는 일이 더 오래 남는다.

## 연계

- 분포·MLE·중도절단·신뢰구간 → [[Data & Statistics/01 확률·통계 기초/index|Data & Statistics · 01 확률·통계 기초]]
- 생존분석·Cox·재발 사건 → [[AI & Automation/02 신뢰성 ML·PdM·DL/index|AI & Automation · 02 신뢰성 ML·PdM·DL]]
- 처방 효과를 인과로 검증 → [[Data & Statistics/03 인과추론·실험설계/index|Data & Statistics · 03 인과추론·실험설계]]
