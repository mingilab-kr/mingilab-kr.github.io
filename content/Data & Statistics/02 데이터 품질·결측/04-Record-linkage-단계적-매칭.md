---
title: "04 Record linkage — 단계적 매칭"
description: "Tier 1∼5 단계적 매칭, 정규화·규칙 변환·상위 자산·퍼지 매칭, 편집 거리와 SequenceMatcher, 검증. 3권 4장."
tags: [DataQuality, RecordLinkage, FuzzyMatching]
created: 2026-12-29
modified: 2026-12-29
---

# 04 Record linkage — 단계적 매칭

3권 4장. WO 파일의 장비 코드와 자산 등록부(Asset Register)의 자산 코드가 항상 똑같지는 않다. 공백, 대소문자, 구분자 차이, 오래된 코드, 상위 자산 코드 사용 등이 섞여 있다. 서로 다른 테이블을 같은 자산으로 연결하는 작업이다.

## 단계적 매칭 (Tiered matching)

신뢰도가 높은 방법부터 차례로 적용하고, 어느 단계에서 매칭됐는지(tier)를 기록한다.

| Tier | 방법 | 신뢰도 |
|---|---|---|
| 1 | 완전 일치 | 최고 |
| 2 | 정규화 후 일치 (공백·대소문자·구분자 통일) | 높음 |
| 3 | 규칙 변환 후 일치 (구 코드 → 신 코드 매핑표) | 중간 |
| 4 | 상위 자산으로 매칭 (부품 코드 → 설비 코드) | 낮음 |
| 5 | 퍼지 매칭 (문자열 유사도 ≥ 기준) | 가장 낮음, 표본 검토 필수 |

```python
import re

def norm_code(s):
    s = str(s).upper().strip()
    s = re.sub(r"[\s_\-]+", "-", s)       # 공백·밑줄·하이픈 통일
    s = re.sub(r"-+", "-", s).strip("-")
    return s

def link(wo, reg, old_to_new=None, fuzzy_cut=0.95):
    reg_norm = {norm_code(c): c for c in reg.asset_code}
    rows = []
    for _, r in wo.iterrows():
        raw = r.equipment_code
        n = norm_code(raw)
        if raw in set(reg.asset_code):
            rows.append((raw, r.work_order, 1, raw))
        elif n in reg_norm:
            rows.append((raw, r.work_order, 2, reg_norm[n]))
        elif old_to_new and n in old_to_new:
            rows.append((raw, r.work_order, 3, old_to_new[n]))
        else:
            # 4·5단계는 별도 규칙(상위 자산, 유사도)으로
            rows.append((raw, r.work_order, None, None))
    return pd.DataFrame(rows, columns=["raw", "work_order", "tier", "asset_code"])
```

## 퍼지 매칭 (Fuzzy matching)

문자열이 얼마나 비슷한지 숫자로 잰다.

- **편집 거리 (Levenshtein distance)** — 한 문자열을 다른 문자열로 바꾸는 데 필요한 최소 삽입·삭제·교체 횟수. `PMP-204` → `PMP-205`는 1.
- **유사도** — $1 - \dfrac{\text{편집거리}}{\text{긴 쪽 길이}}$.

```python
from difflib import SequenceMatcher
round(SequenceMatcher(None, "PMP-204", "PMP-205").ratio(), 3)   # 0.857
```

주의: **코드가 한 글자 다르면 다른 자산인 경우가 많다.** `PMP-204`와 `PMP-205`는 이웃한 다른 펌프다. 장비 코드는 퍼지 매칭을 아주 보수적으로 써야 한다(예: 유사도 0.95 이상 + 대표 표본을 사람이 확인).

## 검증

- **매칭률** — tier별 비율을 리포트한다. 예: 이벤트 자산의 9할 이상이 tier 1∼2에서 매칭됐다.
- **1:N 매칭 점검** — 한 WO 자산이 여러 Register 자산에 걸리면 오류.
- **표본 검토** — 낮은 tier에서 무작위 표본을 뽑아 사람이 확인한다.

## 자주 하는 실수

- **퍼지 매칭을 기본으로 쓰기.** 한 글자 차이를 같은 자산으로 붙여 고장 이력을 뒤섞는다.
- **tier를 기록하지 않기.** 나중에 "이 매칭을 믿어도 되나"를 못 판단한다.
- **1:N 매칭을 방치하기.** 한 이벤트가 두 자산에 붙으면 수명 계산이 두 배가 된다.
- **정규화 규칙을 코드 안에만 두고 문서화하지 않기.** 다른 사람이 재현할 수 없다.

## 체크포인트

- [ ] tier 1∼5를 순서대로 적용하고 결과에 tier를 남겼나
- [ ] 퍼지 매칭은 아주 보수적인 기준과 표본 검토를 붙였나
- [ ] 1:N 매칭을 점검했나
- [ ] tier별 매칭률과 미매칭 목록을 리포트했나
- [ ] 구 코드 → 신 코드 매핑표의 근거를 남겼나

## 이어지는 곳

- 결함 9종 → [[01-정비-데이터-결함-9종-처리원칙|01 정비 데이터 결함 9종]]
- 텍스트에서 부위 추론 → [[05-규칙기반-추론-토큰-사전|05 규칙 기반 추론 — 토큰 사전]]
- PdM 센서 ID ↔ 장비 코드 → [[07-PdM-경보-운영-피드백|AI & Automation · 07 PdM 경보 운영]]
