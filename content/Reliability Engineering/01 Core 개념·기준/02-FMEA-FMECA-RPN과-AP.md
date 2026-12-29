---
title: "02 FMEA·FMECA — RPN과 AP"
description: "FMEA 7단계, 회전 유닛 워크시트 예시, S·O·D 기준, RPN의 한계와 Action Priority, FMECA criticality, 데이터 기반 FMEA. 2권 2장."
tags: [Reliability, FMEA, FMECA, RCM]
---

# 02 FMEA·FMECA — RPN과 AP


## 작성 흐름 7단계

1. **범위 정하기** — 어떤 시스템, 어떤 경계까지 (예: 유닛 본체와 구동부, 공급 라인은 제외).
2. **구조 분석** — 시스템 → 하위 조립품 → 부품으로 나눈다 (ISO 14224 taxonomy 활용).
3. **기능 분석** — 각 부품이 해야 할 일을 "동사 + 목적어 + 기준"으로 쓴다. 예: "출력 유량을 정격의 ±5% 안으로 유지한다".
4. **고장 분석** — 기능을 못 하는 방식(고장 모드), 그 영향, 원인을 적는다.
5. **위험 평가** — 심각도(S), 발생도(O), 검출도(D)를 매긴다.
6. **대책 수립** — 위험이 큰 순서로 예방·검출 대책, 담당자, 기한을 정한다.
7. **결과 확인** — 대책 후 S·O·D를 다시 매겨 효과를 확인한다.

## 예제 워크시트 — 유닛

| 기능·고장 모드 | 영향 | 원인(메커니즘) | 현재 관리 | S · O · D → RPN |
|---|---|---|---|---|
| 출력 유량 유지 / 유량 저하 | 생산 감산, 정지 | 회전체 마모·이물 막힘 | 고장 후 분해 조정 | 7 · 8 · 6 → 336 |
| 축 지지 / 진동 상승 | 부품 파손, 정지 | 급유 부족, 정렬 불량 | 분기 1회 급유 | 8 · 4 · 5 → 160 |
| 축 밀봉 / 씰 누유 | 유실, 오염, 정지 | 씰 마모·체결 풀림 | 고장 후 교체 | 6 · 6 · 4 → 144 |
| 온도 유지 / 과열 | 회전 불가 | 냉각 불량, 과부하 | 온도 감시 없음 | 8 · 3 · 7 → 168 |

S·O·D 점수 기준 (예시, 1∼10):

| 점수 | 심각도 S | 발생도 O | 검출도 D |
|---|---|---|---|
| 9∼10 | 안전·법규 위반 | 거의 매주 | 검출 수단 없음 |
| 7∼8 | 시스템 전체 정지 | 매월 | 고장 후에야 앎 |
| 4∼6 | 일부 기능 저하 | 분기 | 정기 점검으로 일부 검출 |
| 1∼3 | 거의 영향 없음 | 연 1회 미만 | 센서·CBM으로 사전 검출 |

## RPN의 한계와 Action Priority(AP)

RPN = S × O × D는 오래 쓰였지만 곱셈이라 심각도가 높은 항목이 묻힌다.

- S = 10, O = 2, D = 2 → **RPN 40** (안전 문제인데 낮게 나옴)
- S = 4, O = 5, D = 5 → **RPN 100** (경미한데 높게 나옴)

AIAG-VDA FMEA(2019)는 RPN 대신 **Action Priority**(AP)를 쓴다. S를 먼저 보고, 그다음 O, D 순으로 High / Medium / Low를 정하는 표(lookup table) 방식이다. 심각도가 높으면 O·D가 낮아도 우선순위가 올라간다. 회의실에서 RPN 순위만 보고 "336이 1순위"를 정하지 않는다.

## FMECA — 정량적 위험도

FMECA(Failure Mode, Effects and Criticality Analysis)는 FMEA에 정량적 criticality를 더한다.

$$
C_m = \beta_{\text{eff}} \times \alpha \times \lambda_p \times t
$$

- $\lambda_p$ : 부품 고장률
- $\alpha$ : 이 모드가 차지하는 비율
- $\beta_{\text{eff}}$ : 이 모드가 그 영향으로 이어질 확률
- $t$ : 운전 시간

여기서 $\beta_{\text{eff}}$는 Weibull 형상모수 β와 다른 기호다(MIL-STD-1629A의 표기). 기호가 같다고 같은 값으로 쓰지 않는다.

## 데이터 기반 FMEA — 회의실 점수를 데이터로 채우기

전통 FMEA의 O(발생도)와 D(검출도)는 경험으로 매긴다. CMMS 이력이 있으면 이 칸들을 데이터로 채울 수 있다.

| FMEA 항목 | 데이터로 채우는 방법 |
|---|---|
| 고장 모드 목록 | 고장 모드 Pareto (시스템 × 부위 × 메커니즘) |
| 발생도 O | 모드별 고장률 = 고장 건수 / (자산 수 × 기간) |
| 심각도 S | Criticality, 정지 시간, 작업시간, 처리량 손실 |
| 검출도 D | CBM 적용 여부, 반복 고장률(검출 못 하니 반복), P-F 간격 |
| 대책 효과 | 대책 전후 고장률 비교 (5권 인과추론) |

위험 점수(건수 × Criticality)는 사실상 O × S의 데이터 버전이다.

```python
import pandas as pd

# 이벤트: 시스템 × 부위 × 메커니즘 단위. 자산 수·기간으로 나눠 발생도(건/자산·년)를 만든다.
ev["year"] = ev["event_time"].dt.year
exposure = assets.groupby(["plant", "year"]).size()          # 자산 수 × 연

by_mode = (ev.groupby(["year", "equipment", "part", "mechanism"])
             .size().rename("n").reset_index())
by_mode["rate"] = by_mode["n"] / by_mode["year"].map(exposure)

# Pareto: 건수와 정지 시간을 같이 본다. 건수만 보면 짧은 정지를 과대평가한다.
pareto = (ev.groupby(["part", "mechanism"])
            .agg(n=("event_id", "count"), downtime_h=("downtime_h", "sum"))
            .sort_values("n", ascending=False))
```


## 체크포인트

- [ ] 범위(경계)와 기능 기준을 숫자로 적었다
- [ ] 고장 모드를 부위·메커니즘까지 나눴다
- [ ] S·O·D 점수 기준표를 먼저 합의했다
- [ ] RPN 대신(또는 함께) AP·심각도 순으로 우선순위를 봤다
- [ ] FMECA에서 $\beta_{\text{eff}}$와 Weibull β를 구분해 표기했다
- [ ] 대책 전후 점수를 다시 매겼다

## 이어지는 곳

- RCM 결정 로직·ISO 14224 → [[03-RCM-결정로직과-ISO14224-마감코드|03 RCM 결정 로직 · ISO 14224 · 마감코드]]
- 고장 3계층 → [[01-수리불가와-수리가능-고장3계층|01 수리불가와 수리가능 · 고장 3계층]]
- 대책 효과 측정 → [[01-상관과-인과-잠재결과|Data & Statistics · 01 상관과 인과 · 잠재 결과]]
