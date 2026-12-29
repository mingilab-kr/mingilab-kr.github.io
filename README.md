# MINGI NOTES

개인 기록 사이트. 데이터의 신뢰성과 의사결정 포인트를 만드는 과정을 적는다.

- Live: https://aldzp923-art.github.io
- Built with [Quartz v4](https://quartz.jzhao.xyz/)
- Deploy: GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

## 구조

- `content/` — 노트 마크다운
  - `Business & Marketing/` — 숏폼 3채널 Trial & Error 로직
  - `AI & Automation/` — 제작 파이프라인, 음성·렌더링 로직
  - `Data & Simulation/` — 야구 한 타석 확률 모델, KBO→MLB 삼진 보정, 타구 물리
- `quartz.config.ts`, `quartz.layout.ts` — 사이트 설정
- `quartz/styles/custom.scss` — 스타일 조정

## 로컬 빌드

```bash
npm ci
npx quartz build
```
