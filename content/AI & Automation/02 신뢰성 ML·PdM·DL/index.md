---
title: "02 신뢰성 ML·PdM·DL"
description: "4권 1∼10장 — Kaplan-Meier·Cox, 재발 사건(Frailty·AFT), 계층 Bayesian·경험적 베이즈, 이상감지, 진동 특징·FFT, 전통 ML·DL·RUL, 경보 운영."
created: 2026-12-29
modified: 2026-12-29
---

# 02 신뢰성 ML·PdM·DL

4권 1∼10장. 2권의 Weibull은 "한 고장 모드의 수명 분포"를 봤다. 현실의 질문은 더 복잡하다 — "어떤 조건에서 고장 위험이 커지는가?", "지금 이 설비가 이상한가?", "얼마나 남았나?"

앞부분(1∼5장)은 정비 기록(WO) 기반 통계 ML, 뒷부분(6∼10장)은 센서 신호 기반 PdM과 Deep Learning이다.

## 노트

| 노트 | 원문 장 | 다루는 것 |
|---|---|---|
| [[01-생존분석-KM-Logrank-Cox|01 생존분석 — KM·Log-rank·Cox]] | 4권 1∼2장 | Kaplan-Meier 계단식 계산, Log-rank, Cox 비례위험·HR, 비례위험 가정 |
| [[02-재발사건-Frailty-AFT|02 재발 사건 — Frailty·AFT]] | 4권 3장 | Andersen–Gill·PWP·Gap time, Frailty 무작위 효과, AFT 해석 |
| [[03-계층Bayesian-경험적베이즈|03 계층 Bayesian · 경험적 베이즈]] | 4권 4장 | No·Complete·Partial pooling, 계층 Weibull, Gamma–Poisson 축소 |
| [[04-이상감지-EWMA-CUSUM-IsolationForest|04 이상 감지 — EWMA·CUSUM·Isolation Forest]] | 4권 5장 | 관리도, 과분산 주의, Isolation Forest, Survival ML·C-index |
| [[05-센서-신호처리-진동특징-FFT|05 센서 신호처리 — 진동 특징·FFT]] | 4권 6∼7장 | 검사 기법별 감지 대상, 나이퀴스트, RMS·첨도·crest, BPFO/BPFI, 포락선, ISO 기준 |
| [[06-전통ML과-딥러닝-PdM-RUL|06 전통 ML과 딥러닝 — PdM·RUL]] | 4권 8∼9장 | 창·특징·라벨, 데이터 누수, GroupKFold, Autoencoder, CNN·LSTM, RUL, 전이 학습 |
| [[07-PdM-경보-운영-피드백|07 PdM 경보 운영 — 피드백 루프]] | 4권 10장 | 정밀도·재현율·선행 시간, 비용 기반 임계값, WO–센서 연결, 경보 피드백 |

## 한 판 요약 — 질문별 도구

| 질문 | 도구 | 노트 |
|---|---|---|
| 어떤 조건에서 고장 위험이 커지나 | Cox 비례위험·HR | [[01-생존분석-KM-Logrank-Cox|01]] |
| 같은 설비가 여러 번 고장 나면 | Frailty·PWP·gap time | [[02-재발사건-Frailty-AFT|02]] |
| 고장이 적은 그룹을 어떻게 안정적으로 | 계층 Bayesian·경험적 베이즈 | [[03-계층Bayesian-경험적베이즈|03]] |
| 이번 달 고장이 비정상인가 | EWMA·CUSUM·음이항 경계 | [[04-이상감지-EWMA-CUSUM-IsolationForest|04]] |
| 베어링이 이상한가 | RMS·첨도·BPFO/BPFI·포락선 | [[05-센서-신호처리-진동특징-FFT|05]] |
| 얼마나 남았나(RUL) | Health Index·유사도·DL·생존 모델 | [[06-전통ML과-딥러닝-PdM-RUL|06]] |
| 경보를 현장이 믿게 하려면 | 정밀도·선행 시간·피드백 | [[07-PdM-경보-운영-피드백|07]] |

## 이 소분류에서 먼저 잡을 것

- **정비 기록만으로는 ML 이득이 작을 때가 많다.** 공변량이 많고 관계가 복잡할 때 쓰고, 반드시 Cox와 C-index로 비교한다.
- **데이터 누수.** 같은 설비·같은 날의 창이 학습과 테스트에 섞이면 점수가 비현실적으로 높아진다. 시간 기준 + 설비 기준(GroupKFold)으로 나눈다.
- **특징 하나만 보지 않는다.** 초기 베어링 결함은 첨도·crest factor가 먼저 오르고, 결함이 커지면 RMS가 오르면서 첨도는 내려간다.
- **경보는 정밀도부터.** 정밀도 20%면 현장이 곧 무시한다(경보 피로).

## 체크리스트

- [ ] Cox의 비례위험 가정을 확인했나
- [ ] 고장이 적은 그룹에 축소(EB·계층)를 적용했나
- [ ] 관리도 한계를 과분산 반영해 정했나
- [ ] 샘플링 주파수가 2.56 × 관심 최고 주파수인가
- [ ] 검증을 시간·설비 기준으로 나눴나
- [ ] 경보 임계값을 오경보 확인 비용과 놓친 고장 비용으로 정했나
- [ ] WO 마감 시 "경보가 맞았는가"를 필수 입력으로 받나

## 이어지는 곳

- Weibull·정비 주기 → [[Reliability Engineering/02 수명·정비주기/index|Reliability Engineering · 02 수명·정비주기]]
- 데이터 아키텍처·MLOps → [[AI & Automation/03 Data Product·MLOps/index|03 Data Product·MLOps]]
