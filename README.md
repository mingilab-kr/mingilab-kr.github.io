# 밍기랩

통계·신뢰성·데이터 분석 노트 사이트.

- Live: https://aldzp923-art.github.io
- Built with [Quartz v4](https://quartz.jzhao.xyz/)
- Deploy: GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

## 구조

- `content/` — 노트 마크다운
  - `Reliability Engineering/` — 신뢰성 공학 Core
  - `Data & Statistics/` — 확률·통계, 데이터 품질, 인과추론
  - `AI & Automation/` — 정비기록 NLP·LLM, 신뢰성 ML·PdM·DL, Data Product·MLOps
  - `Side Lab/` — 야구 시뮬레이션, 영상 제작 연습, 숏츠 자동화
- `quartz.config.ts`, `quartz.layout.ts` — 사이트 설정
- `quartz/styles/custom.scss` — 스타일

## 로컬 빌드

```bash
npm ci
npx quartz build
```
