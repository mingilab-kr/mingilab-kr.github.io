---
title: "06 전통 ML과 딥러닝 — PdM·RUL"
description: "창·특징·라벨, 데이터 누수와 GroupKFold, Autoencoder 이상 감지, CNN·LSTM, RUL, 전이 학습. 4권 8∼9장."
tags: [PdM, MachineLearning, DeepLearning, RUL]
created: 2026-12-29
modified: 2026-12-29
---

# 06 전통 ML과 딥러닝 — PdM·RUL

4권 8∼9장. 센서 데이터를 창으로 자르고 특징을 뽑아 라벨을 붙이고, 검증에서 누수를 막는다. 그다음 "언제 딥러닝을 쓰나"와 "얼마나 남았나(RUL)"를 본다.

## 센서 데이터 ML 흐름

1. **구간 나누기** — 연속 신호를 일정 길이(예: 1초) 창으로 자른다.
2. **특징 추출** — 창마다 RMS, 첨도, 대역별 에너지, 결함 주파수 진폭 등.
3. **라벨 연결** — 창을 WO 고장 시점과 연결한다(예: 고장 전 7일 = "이상", 30일 이상 전 = "정상").
4. **모델 학습** — Gradient Boosting, Random Forest.
5. **평가** — 시간 순서로 나눠 검증한다(미래 데이터로 테스트).
6. **경보 설계** — 임계값, 연속 $n$회 초과 시 경보 등.

## 가장 어려운 부분 — 라벨

| 문제 | 해결 |
|---|---|
| 고장이 드물다 (라벨 희소) | 정상 데이터만으로 학습하는 비지도·준지도 방법 |
| 고장 시점이 부정확 (WO 생성 시각 ≠ 고장 시각) | 고장 전 구간을 넓게 잡고, 여러 창 길이로 민감도 확인 |
| 정비 후 신호가 바뀜 | 정비 이벤트로 baseline 재설정 |
| 설비마다 정상 수준이 다름 | 설비별 정규화, 설비별 baseline |

## 검증 함정 — 데이터 누수 (Leakage)

같은 설비, 같은 날의 창이 학습과 테스트에 섞이면 점수가 비현실적으로 높아진다. 반드시 **시간 기준**(과거로 학습 → 미래로 테스트)과 **설비 기준**(학습에 없던 설비로 테스트)으로 나눈다.

```python
from sklearn.model_selection import GroupKFold, TimeSeriesSplit

# 설비 단위로 나누기: 같은 설비가 학습·검증에 동시에 들어가지 않음
for tr, te in GroupKFold(n_splits=5).split(X, y, groups=asset_id):
    model.fit(X.iloc[tr], y.iloc[tr])
    print(score(model, X.iloc[te], y.iloc[te]))

# 시간 순서: 앞 구간으로 학습, 뒤 구간으로 테스트
for tr, te in TimeSeriesSplit(n_splits=4).split(X):
    ...
```

두 기준을 한꺼번에 적용하려면 "설비 × 기간"을 그룹으로 묶어 GroupKFold를 돌린다.

## 언제 딥러닝을 쓰나

| 상황 | 추천 |
|---|---|
| 데이터 적음, 특징이 물리적으로 알려짐 | 특징 + Gradient Boosting |
| 원시 신호가 많고 특징 설계가 어려움 | 1D-CNN, 스펙트로그램 + 2D-CNN |
| 긴 시간 흐름(열화 추세)이 중요 | LSTM, TCN, Transformer |
| 고장 라벨이 거의 없음 | Autoencoder 이상 감지 |

## Autoencoder 이상 감지 — 라벨 없이

아이디어: 정상 데이터만으로 "입력을 압축했다가 복원하는" 신경망을 학습한다. 정상 패턴은 잘 복원하지만, 처음 보는 이상 패턴은 복원 오차가 커진다.

```
입력 x (특징 또는 스펙트럼) → 인코더 → 압축 표현 z → 디코더 → 복원 x̂
이상 점수 = ‖x − x̂‖²      (정상 데이터의 99% 분위수를 임계값으로)
```

```python
import torch
import torch.nn as nn

class AE(nn.Module):
    def __init__(self, d):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(d, 32), nn.ReLU(), nn.Linear(32, 8))
        self.dec = nn.Sequential(nn.Linear(8, 32), nn.ReLU(), nn.Linear(32, d))
    def forward(self, x):
        return self.dec(self.enc(x))

model = AE(d=X_normal.shape[1])          # X_normal: 정상 구간 특징 텐서 (표준화된 값)
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
for epoch in range(100):
    recon = model(X_normal)
    loss = ((recon - X_normal) ** 2).mean()
    opt.zero_grad(); loss.backward(); opt.step()

score = ((model(X_all) - X_all) ** 2).mean(dim=1)      # 클수록 이상
threshold = torch.quantile(score[: len(X_normal)], 0.99)
```

## CNN과 시계열 모델

- **1D-CNN** — 원시 진동 파형에서 충격 패턴 같은 국소 특징을 자동으로 학습.
- **스펙트로그램 + 2D-CNN** — 시간 × 주파수 그림을 이미지처럼 분류.
- **LSTM / TCN / Transformer** — 일별 특징의 긴 흐름에서 열화 추세를 학습.

## RUL (잔존 수명) 예측

| 방법 | 원리 |
|---|---|
| Health Index 외삽 | 상태 지표를 추세선으로 늘려 임계값 도달 시점 계산 |
| 유사도 기반 | 과거 고장 설비의 열화 궤적 중 가장 비슷한 것과 비교 |
| 회귀·DL | 센서 시계열 → 남은 시간 직접 예측 |
| 생존 모델 + 공변량 | 현재 상태를 공변량으로 넣은 Cox·Weibull |

연습용 공개 데이터: NASA C-MAPSS(엔진 열화, RUL), CWRU Bearing Data(베어링 결함 진동).

**Transfer learning** — 설비 A에서 학습한 모델을 비슷한 설비 B에 적은 데이터로 맞춘다. 설비가 많고 각각의 고장 데이터는 적은 현장에 유용하다.

## 자주 하는 실수

- **같은 설비의 창을 학습·테스트에 나눠 넣기.** 점수가 비현실적으로 높아진다.
- **라벨이 적은데 지도학습 DL부터 돌리기.** 특징 + Gradient Boosting이 먼저다.
- **정비 후 신호 변화를 그대로 두기.** baseline을 재설정한다.
- **고장 전 구간을 너무 좁게 잡기.** WO 생성 시각이 고장 시각과 다르다.
- **Autoencoder 임계값을 검증 없이 정하기.** 정상 데이터 분위수 + 별도 검증 구간으로 정한다.

## 체크포인트

- [ ] 창 길이·특징·라벨 규칙을 표로 적었나
- [ ] 검증을 시간·설비 기준(GroupKFold·TimeSeriesSplit)으로 나눴나
- [ ] 정상 수준을 설비별로 정규화했나
- [ ] DL 도입 전에 전통 ML baseline이 있나
- [ ] RUL의 평가 구간과 결측 구간을 구분했나

## 이어지는 곳

- 진동 특징·FFT → [[05-센서-신호처리-진동특징-FFT|05 센서 신호처리 — 진동 특징·FFT]]
- 경보 운영 → [[07-PdM-경보-운영-피드백|07 PdM 경보 운영]]
- 생존 모델 → [[01-생존분석-KM-Logrank-Cox|01 생존분석 — KM·Log-rank·Cox]]
