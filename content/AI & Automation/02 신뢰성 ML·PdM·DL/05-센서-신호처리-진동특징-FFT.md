---
title: "05 센서 신호처리 — 진동 특징·FFT"
description: "CBM·PdM 흐름, 기법별 감지 대상, 나이퀴스트, RMS·첨도·crest factor, BPFO/BPFI, 포락선 분석, ISO 진동 기준. 4권 6∼7장."
tags: [PdM, Vibration, FFT, SignalProcessing]
---

# 05 센서 신호처리 — 진동 특징·FFT


## CBM·PdM의 흐름

| 기법 | 측정 | 잘 잡는 고장 | 적용 예 |
|---|---|---|---|
| 진동 (Vibration) | 가속도·속도 | 부품, 불균형, 정렬 불량, 느슨함 | 산업용 구동부·회전 유닛 구동부 |
| 열화상 (Thermography) | 표면 온도 | 전기 접촉 불량, 과부하, 부품 과열 | 전기 제어반 |
| 초음파 (Ultrasound) | 고주파 음 | 초기 부품 손상, 급유 부족, 에어 누설 | 부품, 공압 라인 |
| 전류 (MCSA) | 구동부 전류 | 회전자·고정자 결함, 부하 이상 | 구동부 |
| 오일 분석 | 입자, 점도 | 기어·부품 마모 | 감속기, 감속 장치 |

## 샘플링 기초

- **샘플링 주파수 $f_s$** — 1초에 측정하는 횟수.
- **나이퀴스트 조건** — 보고 싶은 최고 주파수의 2배 이상으로 샘플링해야 한다($f_s \ge 2 f_{max}$). 실무는 2.56배를 많이 쓴다. 1,000 Hz까지 보려면 최소 2,000 Hz, 실무 2,560 Hz.
- 위반하면 **앨리어싱**(aliasing)으로 높은 주파수가 낮은 주파수로 잘못 보인다.

## 시간 영역 특징

진동 신호 8개 샘플: 0.1, −0.2, 0.3, −0.1, 2.0, −0.3, 0.2, −0.1 (가운데에 충격 하나).

| 특징 | 공식 | 값 | 의미 |
|---|---|---:|---|
| RMS | $\sqrt{\text{평균}(x^2)}$ | 0.73 | 전체 진동 에너지. 불균형·정렬 불량에 반응 |
| Peak | $\max\lvert x\rvert$ | 2.0 | 최대 충격 |
| Crest factor | Peak / RMS | 2.73 | 충격성. 초기 부품 결함에서 상승 |
| 첨도 (Kurtosis) | 4차 모멘트 / 분산² | 5.32 | 정규분포 = 3. 3보다 크면 충격성 신호 |

전형적 진행: 부품 결함 초기에는 **첨도·crest factor가 먼저 오르고**, 결함이 커지면 **RMS가 오르면서 첨도는 오히려 내려간다**. 그래서 하나의 특징만 보면 안 된다.

## 주파수 영역 — FFT

| 주파수 | 의심 원인 |
|---|---|
| 1× 회전 주파수 | 불균형 |
| 2× 회전 주파수 | 축 정렬 불량 |
| 다수의 고조파 | 기계적 느슨함 |
| 부품 결함 주파수 (BPFO, BPFI 등) | 부품 외륜·내륜 손상 |

### 부품 결함 주파수 계산

$$
BPFO = \frac{n}{2} f_r \Bigl(1 - \frac{d}{D}\cos\phi\Bigr), \qquad
BPFI = \frac{n}{2} f_r \Bigl(1 + \frac{d}{D}\cos\phi\Bigr)
$$

$n$: 볼 개수, $d$: 볼 지름, $D$: 피치 지름, $\phi$: 접촉각, $f_r$: 축 회전 주파수(Hz).

예제: 볼 9개, $d = 7.94$ mm, $D = 39$ mm, $\phi = 0°$, 1,500 rpm($f_r = 25$ Hz)

$$
BPFO = 4.5 \times 25 \times (1 - 0.2036) = 89.6\text{ Hz}
$$

$$
BPFI = 4.5 \times 25 \times (1 + 0.2036) = 135.4\text{ Hz}
$$

스펙트럼(또는 envelope 스펙트럼)에서 89.6 Hz와 그 배수에 피크가 보이면 외륜 손상을 의심한다.

## Envelope analysis (포락선 분석)

부품 충격은 고주파 공진을 일으키고, 그 진폭이 결함 주파수로 오르내린다. 고주파 대역을 걸러내고 → 진폭의 포락선(envelope)을 구하고 → 그 포락선을 FFT 하면 결함 주파수가 뚜렷하게 보인다. 초기 부품 결함 진단의 표준 방법이다.

```python
import numpy as np
from scipy import signal, stats

fs = 25600                                         # 샘플링 주파수 (Hz)
x = load_vibration()                               # 1초 분량 신호
rms = np.sqrt(np.mean(x ** 2))
kurt = stats.kurtosis(x, fisher=False)             # 정규분포 = 3
f, Pxx = signal.welch(x, fs=fs, nperseg=4096)      # 파워 스펙트럼

# envelope: 고주파 대역통과 → Hilbert 변환 → 포락선 → FFT
b, a = signal.butter(4, [2000, 8000], btype="band", fs=fs)
env = np.abs(signal.hilbert(signal.filtfilt(b, a, x)))
fe, Pe = signal.welch(env - env.mean(), fs=fs, nperseg=8192)
```

## 판정 기준

- **ISO 10816 / 20816** — 시스템 등급별 진동 속도 RMS(mm/s) 기준으로 A(양호) ∼ D(위험) 구역을 정한다.
- **열화상** — 같은 조건의 비교 대상 대비 온도 차($\Delta T$)로 등급을 매긴다. 기준값은 회사 표준이나 NETA 등 지침을 따른다.
- **시스템별 baseline** — 절대 기준보다 그 시스템의 정상 상태 대비 변화가 더 민감한 경우가 많다.


## 체크포인트

- [ ] 샘플링 주파수가 2.56 × 관심 최고 주파수인가
- [ ] RMS·Peak·Crest·첨도를 함께 봤나
- [ ] FFT에서 1×·2×·결함 주파수를 계산해 비교했나
- [ ] 부품은 envelope 스펙트럼까지 봤나
- [ ] ISO 등급과 시스템별 baseline을 같이 적었나
- [ ] 정비 이벤트 후 baseline을 재설정했나

## 이어지는 곳

- 센서 ML·DL → [[06-전통ML과-딥러닝-PdM-RUL|06 전통 ML과 딥러닝 — PdM·RUL]]
- 경보 선행 시간 → [[07-PdM-경보-운영-피드백|07 PdM 경보 운영]]
- P-F 간격 → [[03-P-F간격-비용모델-RAM-시스템신뢰도|Reliability Engineering · 03 P-F 간격 · 비용 모델 · RAM]]
