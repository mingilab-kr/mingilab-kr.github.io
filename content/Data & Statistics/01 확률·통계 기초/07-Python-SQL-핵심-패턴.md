---
title: "07 Python·SQL 핵심 패턴"
description: "pandas·NumPy·SciPy·statsmodels·lifelines, TBF 계산(pandas·SQL window function), 재현 가능한 분석 습관. 1권 8장."
tags: [Statistics, Python, SQL, pandas]
created: 2026-12-29
modified: 2026-12-29
---

# 07 Python·SQL 핵심 패턴

1권 8장. 계산을 매번 손으로 하지 않고 코드로 남기는 도구와 습관. 분석 전체를 다시 돌릴 수 있으면 결론이 흔들리는 순간에 바로 다시 볼 수 있다.

## Python 핵심 라이브러리

| 라이브러리 | 용도 |
|---|---|
| pandas | 표 데이터 처리 (필터, 그룹, 결합) |
| NumPy | 배열 계산 |
| SciPy | 분포(`scipy.stats`), 최적화(`scipy.optimize`) |
| statsmodels | 회귀, GLM, 검정 |
| lifelines | 생존분석(Kaplan-Meier, Cox, Weibull) |

## 고장 간격(TBF) 계산 — pandas

TBF(Time Between Failures): 연속된 두 고장 사이 시간.

```python
df = df.sort_values(["asset", "part", "event_time"])
df["prev_time"] = df.groupby(["asset", "part"])["event_time"].shift(1)
df["tbf_days"] = (df.event_time - df.prev_time).dt.total_seconds() / 86400
```

- 정렬을 먼저 한다. `shift(1)`은 현재 행 순서를 따른다.
- 첫 고장은 `prev_time`이 비어 TBF가 NaN이다. 분석에서 이 구간을 어떻게 돌릴지(좌측 절단·제외)를 따로 정한다.
- 자산 × 부위 단위로 나눈다. 자산만 묶으면 부위가 다른 고장 간격이 섞인다.

## 같은 계산 — SQL window function

```sql
SELECT asset, part, event_time,
       DATEDIFF('day',
                LAG(event_time) OVER (PARTITION BY asset, part ORDER BY event_time),
                event_time) AS tbf_days
FROM maintenance_events;
```

- `LAG(...) OVER (PARTITION BY ... ORDER BY ...)` — 같은 그룹 안에서 바로 앞 행의 값을 가져온다.
- `PARTITION BY` — 그룹 나누기(자산 × 부위).
- `ORDER BY` — 그룹 안의 순서(시간).
- `ROW_NUMBER`, `LEAD`를 쓰면 첫 구간·다음 고장까지의 시간을 같은 방식으로 붙일 수 있다.

## 재현 가능한 분석 습관

1. **원본 데이터는 절대 수정하지 않는다** (읽기 전용).
2. **단계별 스크립트**(정제 → 분석 → 리포트)로 나누고, 각 단계의 출력 파일을 남긴다.
3. **모든 제외·변환 규칙을 코드에 남긴다.** "엑셀에서 손으로 지움"은 재현 불가.
4. **Git으로 버전 관리한다.**

## 자주 하는 실수

- **정렬 없이 `shift`를 쓰기.** 자산·부위별 시간 순서가 아니면 TBF가 엉킨다.
- **원본 CSV를 열어 컬럼을 고치기.** 다음 실행에서 재현이 안 된다.
- **첫 고장 구간을 그대로 수명으로 쓰기.** 관측 시작 전 나이를 모르는 구간이다.
- **단계별 출력을 남기지 않기.** 중간 결과가 없으면 숫자가 왜 달라졌는지 못 찾는다.

## 체크포인트

- [ ] 정렬과 그룹(`asset`, `part`)이 TBF 계산에 들어갔나
- [ ] 창 함수의 `PARTITION BY`·`ORDER BY`가 pandas와 같은 결과를 내나
- [ ] 원본은 읽기 전용이고, 정제 규칙이 코드에 있나
- [ ] 단계별 출력 파일과 Git 커밋이 남아 있나

## 이어지는 곳

- 중도절단·MLE → [[02-MLE-중도절단|02 MLE와 중도절단]]
- 데이터 검증 자동화 → [[07-데이터-검증-자동화|02 데이터 품질·결측 · 07 데이터 검증 자동화]]
- 생존분석 코드 → [[01-생존분석-KM-Logrank-Cox|AI & Automation · 01 생존분석]]
