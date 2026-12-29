---
title: "03 규칙에서 Transformer·LLM까지"
description: "Level 1∼5 단계별 분류 전략, 계층 분류, LLM 구조화 추출 프롬프트와 관리 항목, 유사 사례 검색. 3권 10장."
tags: [NLP, LLM, Transformer, Classification]
created: 2026-12-29
modified: 2026-12-29
---

# 03 규칙에서 Transformer·LLM까지

3권 10장. 정비 기록 분류를 한 번에 LLM으로 끝내지 않는다. 아래 단계부터 올라가면서 **같은 평가셋에서 얼마나 나은지 숫자로 보여줘야** 한다. "LLM을 썼다"는 그 자체로 성과가 아니다.

## 단계적 접근

| Level | 방법 | 필요 라벨 | 특징 |
|---|---|---|---|
| 1 | 규칙 + 사전 | 없음 | 정밀도 높음, 재현율 한계, 설명 가능 |
| 2 | TF-IDF + 선형 분류기 | 수백 건 | 강력한 baseline |
| 3 | 임베딩 + 분류기 / 유사 사례 | 수백 건 | 표현 다양성에 강함 |
| 4 | Transformer 미세조정 | 수천 건 | 최고 정확도 |
| 5 | LLM 구조화 추출 | 수십 건 예시 | 라벨이 적을 때 강함, 비용·일관성 관리 필요 |

## Level 2 — TF-IDF + 로지스틱 회귀

```python
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

X_train, X_test, y_train, y_test = train_test_split(
    texts, labels, test_size=0.2, stratify=labels, random_state=0)
# model은 02 노트의 TfidfVectorizer + LogisticRegression 파이프라인
model.fit(X_train, y_train)
print(classification_report(y_test, model.predict(X_test)))
```

## 계층 분류 (Hierarchical classification)

FMEA 구조(설비군 → 부위 → 메커니즘)를 그대로 반영한다.

- **방법 A (단계별)** — 설비군을 먼저 예측 → 그 설비군에서 가능한 부위만 후보로 예측.
- **방법 B (제약 후처리)** — 전체 부위를 예측한 뒤 설비군과 맞지 않는 조합은 제거.

"설비군 × 부위 허용 조합" 규칙은 방법 B에 해당한다. 상위 분류가 맞으면 하위 분류가 쉬워지고, 틀린 조합이 나오는 것을 막을 수 있다.

## Level 5 — LLM 구조화 추출

LLM에게 출력 형식(스키마)과 허용 값 목록을 주고 JSON으로 답하게 한다.

```text
[지시]
다음 정비 기록에서 고장 부위, 고장 메커니즘, 조치 유형을 추출하라.
- part 는 아래 목록 중 하나: Bearing, Mechanical Seal, Impeller, Coupling, Sensor, Belt, 비특정
- mechanism 은 아래 목록 중 하나: 마모, 파손, 체결 풀림, 정렬/설정 불량, 이물/오염, 윤활 부족, unknown
- action 은 교체 / 조정 / 청소 / 재설정 / 점검 중 하나
- 근거가 없으면 "unknown"
JSON으로만 답하라: {"part": ..., "mechanism": ..., "action": ..., "evidence": "근거 문구"}

[기록]
현상: 펌프 토출부 진동 상승, 이물 섞임 / 원인: 메커니컬 씰 누유로 윤활 유실 / 조치: 씰 교체
```

## LLM 사용 시 관리할 것

| 항목 | 이유 | 방법 |
|---|---|---|
| 허용 값 제한 | 새로운 이름을 만들어냄 | 목록 제공 + 결과를 목록과 대조해 벗어나면 "unknown" |
| 근거 문구 | 환각(hallucination) 확인 | `evidence`가 원문에 실제로 있는지 문자열 검사 |
| 일관성 | 같은 입력에 다른 답 | temperature 0, 같은 프롬프트 버전 고정 |
| 비용·속도 | 수만 건 처리 | 규칙으로 확실한 건은 규칙으로, 애매한 건만 LLM |
| 보안 | 사내 데이터 외부 전송 | 회사가 승인한 환경(예: 사내·플랫폼 내장 LLM)만 사용 |

```python
def validate_llm(out, text, allowed, vocab):
    # 허용 값 목록과 대조하고, evidence가 원문에 실제로 있는지 검사한다
    for k in ("part", "mechanism", "action"):
        if out.get(k) not in allowed[k]:
            out[k] = "unknown"
    ev = out.get("evidence", "")
    out["evidence_ok"] = bool(ev) and ev in text
    return out
```

## 유사 사례 검색 (임베딩 활용)

새 WO가 들어오면 과거 WO 중 가장 비슷한 것(코사인 유사도 상위 $k$개)을 보여준다. 분류뿐 아니라 "과거에 이 고장은 어떻게 고쳤나"를 현장에 바로 제시할 수 있다.

$$
\cos(A,B) = \frac{A \cdot B}{|A|\,|B|}
$$

1에 가까울수록 비슷하다.

## 자주 하는 실수

- **평가셋을 단계마다 바꾸기.** 비교가 안 된다. 평가셋을 고정한다.
- **LLM 결과의 허용 값을 검사하지 않기.** 목록 밖 이름이 그대로 들어온다.
- **evidence 없이 LLM 결과를 받기.** 환각을 확인할 방법이 없다.
- **모든 기록을 LLM으로 보내기.** 규칙으로 확실한 건은 규칙으로 처리해 비용을 줄인다.

## 체크포인트

- [ ] 같은 평가셋에서 Level 1∼5를 비교했나
- [ ] 계층 제약(설비군 × 부위)을 후처리에 넣었나
- [ ] LLM 출력을 허용 값 목록과 대조했나
- [ ] `evidence`가 원문에 있는지 검사했나
- [ ] temperature 0, 프롬프트 버전을 고정했나
- [ ] 규칙으로 확실한 건은 LLM을 건너뛰나

## 이어지는 곳

- 전처리·표현 → [[02-정비텍스트-전처리-표현-TFIDF|02 정비 텍스트 전처리·표현]]
- 평가 → [[04-분류-평가-정밀도-재현율-kappa|04 분류 평가]]
- 규칙 기반 추론 → [[05-규칙기반-추론-토큰-사전|Data & Statistics · 05 규칙 기반 추론]]
