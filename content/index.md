---
title: "Home"
description: "데이터를 그대로 믿지 않고, 가정과 실측을 나눠 검증해 판단 기준(의사결정 포인트)을 만드는 과정을 기록한다."
created: 2026-12-29
modified: 2026-12-29
---

## 데이터의 신뢰성과 의사결정 포인트를 만드는 기록

난 데이터의 신뢰성이나 의사결정 포인트를 만들어 주는 사람이다.

숫자를 그대로 옮겨 적는 일보다, 그 숫자가 어떤 가정 위에 서 있는지 실측과 추정으로 나눠 보고, 다음에 무엇을 할지 고를 수 있는 판단 기준을 만드는 쪽이 맞다. 이 공간에는 그 과정에서 나온 메모를 둔다.

## 구조 — Core 1∼3, Side Lab 4

앞의 세 칸은 5권 학습서를 기준으로 다시 묶은 **Core**다. 뒤의 한 칸은 개인적으로 굴려 보는 **Side Lab**이다.

| 구분 | 대분류 | 다루는 것 |
|---|---|---|
| Core 1 | [[Reliability Engineering/index|Reliability Engineering]] | 고장 정의·FMEA·RCM·ISO 14224, Weibull·수리가능 시스템·정비 주기 |
| Core 2 | [[Data & Statistics/index|Data & Statistics]] | 확률·통계 기초, 데이터 품질·결측, 인과추론·실험설계 |
| Core 3 | [[AI & Automation/index|AI & Automation]] | 정비기록 NLP·LLM, 신뢰성 ML·PdM·DL, Data Product·MLOps |
| Side Lab 4 | [[Side Lab/index|Side Lab]] | 숏폼 T&E, 채널별 실험 기록, 야구 시뮬레이션, 콘텐츠 자동화 |

### Core 소분류 한눈에

| 대분류 | 소분류 | 한 줄 |
|---|---|---|
| Reliability Engineering | [[Reliability Engineering/01 Core 개념·기준/index|01 Core 개념·기준]] | 수리불가/가능, 고장 3계층, Nowlan & Heap, FMEA·FMECA, RCM, ISO 14224 |
| | [[Reliability Engineering/02 수명·정비주기/index|02 수명·정비주기]] | Weibull 심화·경쟁 위험, HPP·NHPP·GRP, P-F 간격·비용 모델, RAM |
| Data & Statistics | [[Data & Statistics/01 확률·통계 기초/index|01 확률·통계 기초]] | PDF/CDF/R(t)/h(t), MLE·중도절단, 신뢰구간·Bootstrap, 검정·다중검정, GLM, Bayesian |
| | [[Data & Statistics/02 데이터 품질·결측/index|02 데이터 품질·결측]] | 결함 9종, MCAR/MAR/MNAR, 관행 변화 탐지, record linkage, 규칙·대체·검증 |
| | [[Data & Statistics/03 인과추론·실험설계/index|03 인과추론·실험설계]] | 잠재 결과, DAG, DiD·ITS·SCCS, 매칭·성향점수, 실험 설계 |
| AI & Automation | [[AI & Automation/01 정비기록 NLP·LLM/index|01 정비기록 NLP·LLM]] | Weak supervision·Active learning, 전처리·표현, 단계별 분류 전략, 평가 지표 |
| | [[AI & Automation/02 신뢰성 ML·PdM·DL/index|02 신뢰성 ML·PdM·DL]] | KM·Cox, Frailty·AFT, 계층 Bayesian, 이상감지, 신호처리, DL·RUL, 경보 운영 |
| | [[AI & Automation/03 Data Product·MLOps/index|03 Data Product·MLOps]] | 원천→정제→마트, Data Product·의사결정 도구, 드리프트·재실행·모니터링 |

## 1권 → 5권 학습 로드맵

| 권 | 제목 | 이 사이트에서는 |
|---|---|---|
| 1권 | 확률·통계 기초 | [[Data & Statistics/01 확률·통계 기초/index|01 확률·통계 기초]] |
| 2권 | 신뢰성 공학 Core | [[Reliability Engineering/01 Core 개념·기준/index|01 Core 개념·기준]] · [[Reliability Engineering/02 수명·정비주기/index|02 수명·정비주기]] |
| 3권 | 데이터 결함·결측 추론과 정비 기록 NLP | [[Data & Statistics/02 데이터 품질·결측/index|02 데이터 품질·결측]] · [[AI & Automation/01 정비기록 NLP·LLM/index|01 정비기록 NLP·LLM]] |
| 4권 | 신뢰성 통계 ML과 PdM·Deep Learning | [[AI & Automation/02 신뢰성 ML·PdM·DL/index|02 신뢰성 ML·PdM·DL]] |
| 5권 | 인과추론·실험 설계와 Data Product·MLOps | [[Data & Statistics/03 인과추론·실험설계/index|03 인과추론·실험설계]] · [[AI & Automation/03 Data Product·MLOps/index|03 Data Product·MLOps]] |

1권의 분포·MLE·중도절단을 먼저 깔고, 2권에서 고장을 정의하고 처방을 고르는 기준을 세운다. 3권에서 지저분한 정비 데이터를 다루는 법, 4권에서 생존분석·센서·PdM, 5권에서 "바꾸면 정말 줄어드나"를 묻는 인과 도구와 운영 체계로 마무리한다.

## Side Lab — 개인적으로 하고 있는 것들

Core의 기준을 밖에서 굴려 보는 실험장이다. 채널 3개는 목적이 하나다. **소비자 반응을 실측으로 보고, 다음 편에서 변수 하나를 바꾸는 것.**

- [[Side Lab/01 숏폼 Trial & Error/index|01 숏폼 Trial & Error]] — 3채널 공통 운영 규칙, 실험 로그, 실패한 것, 다음 변수
- [[Side Lab/02 채널별 실험 기록/index|02 채널별 실험 기록]] — 한타석랩 · 철학의힘 · 모르면손해보는돈 로직 노트
- [[Side Lab/03 야구 시뮬레이션/index|03 야구 시뮬레이션]] — 한 타석 확률 모델, KBO→MLB 삼진 보정 1.52배(5,074타석 정정 메모), 타구 물리
- [[Side Lab/04 콘텐츠 자동화/index|04 콘텐츠 자동화]] — 쇼츠 자동 제작 파이프라인, 음성 처리·렌더링 로직

### 메모 원칙

- 실측과 추정을 문장에서도 나눠 쓴다. 추정이면 추정이라고 적는다.
- 추정치를 실제 결과처럼 쓰지 않는다.
- 바꾼 건 왜 바꿨는지, 실패한 건 무엇이 실패였는지 같이 남긴다.
- 표본이 작으면 타수·타석을 같이 적는다.
- 확인 안 된 값은 빈칸으로 둔다. 그럴듯한 숫자로 채우지 않는다.

KBO→MLB 삼진 보정 계수도 마찬가지다. "1.52배"라는 숫자 자체보다 그 숫자가 10명·5,074타석의 실측에서 어떻게 나왔고, 부트스트랩 범위와 한계가 무엇인지가 먼저다. 보정을 빼고(1.0배) KBO 원본 지표만 놓고 보는 갈래를 따로 두는 것도 같은 이유다. 같은 타석을 보정 하나로 "못 친다"고 닫아 버리지 않기 위해서다.

→ [[KBO-MLB-삼진보정-및-타구물리|KBO→MLB 삼진 보정과 타구 물리]]
