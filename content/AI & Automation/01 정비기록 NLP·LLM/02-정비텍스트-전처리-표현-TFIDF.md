---
title: "02 정비 텍스트 전처리·표현 — TF-IDF"
description: "TLP 특징, 구조 분리→정규화→오타 사전→토큰화→불용어, BoW·TF-IDF·임베딩·Transformer, TF-IDF 계산 예제와 문자 n-gram 코드. 3권 9장."
tags: [NLP, TLP, TFIDF]
created: 2026-12-29
modified: 2026-12-29
---

# 02 정비 텍스트 전처리·표현 — TF-IDF

3권 9장. 정비 텍스트는 일반 문장과 다르다. 그래서 일반 NLP 도구를 그대로 쓰면 성능이 떨어진다. 도메인 특화 짧은 텍스트(TLP, Technical Language Processing)로 다뤄야 한다.

## 정비 텍스트의 특징

| 특징 | 예 |
|---|---|
| 짧고 문법이 불완전 | "롤러 끼임 제거 후 재가동" |
| 한·영 혼용, 약어 | "PB 말림", "QR 미인식", "EMO 해제" |
| 오타·변형 | "컨베어", "컨베이어", "콘베어" |
| 도메인 전용 어휘 | "사행", "슬립", "텐션드럼" |
| 반구조화 | "현상: … 원인: … 조치: …" |

## 전처리 흐름

1. **구조 분리** — "현상 / 원인 / 조치" 구간을 정규식으로 나눈다. 원인 구간이 가장 정보가 많다.
2. **정규화** — 대소문자, 전각·반각, 특수문자, 연속 공백.
3. **동의어·오타 사전** — "컨베어/콘베어/컨베이어" → "컨베이어".
4. **토큰화** — 한국어는 형태소 분석기(Kiwi, MeCab-ko 등)로 "벨트가" → "벨트 + 가"처럼 조사를 떼어낸다. 짧은 기술 문장에서는 글자 n-gram(2∼4글자 조각)이 형태소보다 강할 때가 많다(오타에 강함).
5. **불용어 제거** — "점검", "발생", "조치", "후"처럼 모든 문서에 나오는 단어.

```python
import re

def split_note(text):
    """'현상: … 원인: … 조치: …'를 구간별로 나눈다."""
    parts = re.split(r"(현상|원인|조치)\s*[:：]", text)
    out = {}
    for i in range(1, len(parts) - 1, 2):
        out[parts[i]] = parts[i + 1].strip()
    return out

def normalize(s):
    s = s.upper().replace("ㆍ", "·")
    s = re.sub(r"\s+", " ", s)
    return s.strip()
```

## 텍스트를 숫자로 — 표현 방법

| 방법 | 원리 | 장점 | 단점 |
|---|---|---|---|
| Bag of Words | 단어 등장 횟수 | 단순 | 흔한 단어가 지배 |
| TF-IDF | 등장 횟수 × 희귀성 | 강력한 baseline, 빠름 | 의미·순서 무시 |
| 단어 임베딩 (Word2Vec, FastText) | 단어를 의미 벡터로 | 유사어 인식 | 문장 의미는 평균으로만 |
| 문장 임베딩 (Sentence-BERT 등) | 문장 전체를 벡터로 | 유사 사례 검색 | 계산량 |
| Transformer 미세조정 | 문맥 이해 모델을 분류에 맞게 학습 | 정확도 최고 수준 | 라벨·GPU 필요 |

## TF-IDF 계산 예제

$$
\text{TF-IDF}(w, d) = \text{TF}(w,d) \times \text{IDF}(w)
$$

$$
\text{TF} = \text{그 문서에서 단어가 나온 횟수}, \qquad
\text{IDF} = \ln\!\frac{\text{전체 문서 수}}{\text{그 단어가 나온 문서 수}}
$$

문서 4개 중 "텐션드럼"이 1개 문서에만 2번 나오면 $\text{IDF} = \ln(4/1) = 1.386$, $\text{TF-IDF} = 2 \times 1.386 = 2.77$. "점검"이 4개 문서 모두에 나오면 $\text{IDF} = \ln(4/4) = 0$ → 정보가 없는 단어로 자동 처리된다.

## Level 2 — TF-IDF + 로지스틱 회귀

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

X_train, X_test, y_train, y_test = train_test_split(
    texts, labels, test_size=0.2, stratify=labels, random_state=0)

model = make_pipeline(
    TfidfVectorizer(analyzer="char_wb", ngram_range=(2, 4), min_df=2),  # 글자 2~4-gram: 오타에 강함
    LogisticRegression(max_iter=2000, class_weight="balanced"),         # 클래스 불균형 보정
)
model.fit(X_train, y_train)
print(classification_report(y_test, model.predict(X_test)))
```

- `analyzer="char_wb"` — 단어 경계 안에서 글자 n-gram을 만든다. 오타·변형에 강하다.
- `class_weight="balanced"` — 작은 범주(예: 드문 부위)를 놓치지 않게 가중치를 준다.
- `stratify=labels` — 클래스 비율을 유지하며 나눈다.

## 자주 하는 실수

- **일반 형태소 분석만 쓰고 글자 n-gram을 안 써 보기.** 짧은 기술 문장·오타가 많은 기록에서는 글자 n-gram이 더 강할 때가 많다.
- **"현상/원인/조치"를 구분하지 않고 한 덩어리로 넣기.** 원인 구간이 가장 정보가 많다.
- **불용어를 도메인 단어까지 빼기.** "점검"은 불용어지만 "점검 후 재발"의 정보는 남겨야 한다.
- **학습·평가 데이터를 나누기 전에 벡터화하기.** 데이터 누수가 생긴다 → 파이프라인 안에서 벡터화.

## 체크포인트

- [ ] 현상·원인·조치 구간을 나눴나
- [ ] 동의어·오타 사전을 만들었나
- [ ] 글자 n-gram과 형태소 토큰화를 비교했나
- [ ] TF-IDF/분류기를 파이프라인으로 묶어 누수를 막았나
- [ ] 불용어 목록에 도메인 정보가 빠지지 않았나

## 이어지는 곳

- 단계별 분류 전략 → [[03-규칙에서-Transformer-LLM까지|03 규칙에서 Transformer·LLM까지]]
- 평가 → [[04-분류-평가-정밀도-재현율-kappa|04 분류 평가 — 정밀도·재현율·kappa]]
- 약한 지도학습 → [[01-Weak-supervision-Active-learning|01 Weak supervision · Active learning]]
