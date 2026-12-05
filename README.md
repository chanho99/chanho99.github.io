# DDANO's Portfolio
> 프로젝트와 기술 스택을 한눈에 파악할 수 있도록 구현한 개인 포트폴리오 사이트

<a href="https://chanho99.github.io"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-%23222222?style=for-the-badge&logo=GitHub-Pages&logoColor=white"></a>
<br>

<img src="./docs/images/preview.png" width="90%" alt="포트폴리오 첫 화면" />
<br><br>

## 📅 Project Information
- 개발 기간 : 2026.12 - 현재
- 개발 인원 : 1명
<br>

## 🛠️ Tech Stack
<div>
  <img alt="Static Badge" src="https://img.shields.io/badge/React-%2361DAFB?style=flat-square&logo=react&logoColor=white">
  <img alt="Static Badge" src="https://img.shields.io/badge/TypeScript-%233178C6?style=flat-square&logo=TypeScript&logoColor=white">
  <img alt="Static Badge" src="https://img.shields.io/badge/Vite-%239135FF?style=flat-square&logo=Vite&logoColor=white">
  <img alt="Static Badge" src="https://img.shields.io/badge/GitHub Actions-%232088FF?style=flat-square&logo=GitHub-Actions&logoColor=white">
</div>
<br>

## ✨ Features
- 라이트/다크 모드 전환 (선택한 테마 저장)
- 스크롤 위치에 따른 등장 애니메이션과 현재 섹션 표시
- 스크롤 진행 바, 맨 위로 이동 버튼
- 카드 호버 및 마우스를 따라가는 스포트라이트 효과
- 프로젝트 메인 화면 미리보기 창
- 모바일 반응형 레이아웃
- `main` 브랜치에 push하면 GitHub Actions로 자동 배포
<br>

## 🚀 Getting Started
```powershell
npm install
npm run dev
```
<br>

## 📁 Structure
콘텐츠(`data`)와 UI(`components`)를 분리해, 프로젝트를 추가할 때 컴포넌트 수정 없이 데이터만 추가하면 되도록 구성

```
src/
├── data/          # 소개, 기술 스택, 프로젝트 내용
├── components/    # 섹션 및 UI 컴포넌트
├── hooks/         # 테마, 스크롤 관련 훅
└── index.css      # 전체 스타일
```
<br>

## 🛠️ Troubleshooting
개발 중 겪은 문제와 해결 과정은 [docs/troubleshooting.md](./docs/troubleshooting.md)에 기록
- 미리보기 창이 열리자마자 닫히는 문제 (React StrictMode와 `<dialog>`)
- 페이지에 8px 가로 스크롤이 생기는 문제 (`100vw`와 스크롤바 폭)
- 스크롤 애니메이션과 카드 호버 효과가 충돌하는 문제 (`translate`와 `transform` 분리)
<br>

## 📝 Credits
- 기술 로고 : [Simple Icons](https://simpleicons.org) (CC0)
- 폰트 : [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License)
- 각 로고의 상표권은 해당 소유자에게 있습니다.
