export type Project = {
  title: string
  /** 제목 옆에 표시할 수치 성과 (선택) */
  highlight?: string
  /** 무엇을 하는 서비스인지 1~2줄 */
  description: string
  period: string
  team: string
  features: string[]
  roles: string[]
  tags: string[]
  github?: string
  demo?: string
  /** 미리보기 창에 보여 줄 메인 화면 스크린샷 */
  preview?: string
}

const screenshot = (repo: string) =>
  `https://raw.githubusercontent.com/chanho99/${repo}/HEAD/images/main.png`

export const projects: Project[] = [
  {
    title: 'Pose Correction',
    highlight: 'F1-score 90%+',
    description: '컴퓨터 사용자를 위한 인공지능 기반 웹캠 자세 교정 프로그램',
    period: '2024.09 - 2025.11',
    team: '3명',
    features: [
      '실시간 자세 분석 및 알림',
      '자세 기록 통계 시각화',
      '맞춤형 스트레칭 추천',
    ],
    roles: [
      'React와 TypeScript를 활용한 사용자 인터페이스 구현',
      'React 프론트엔드와 Flask 백엔드 간 API 연동',
      'Electron을 활용한 데스크톱 애플리케이션 구현',
      'Flask 기반 회원가입 및 로그인 기능 구현',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Electron', 'Flask', 'MediaPipe', 'PyTorch'],
    github: 'https://github.com/chanho99/pose-correction',
    preview: screenshot('pose-correction'),
  },
  {
    title: 'Alcohol Info Platform',
    description: '다양한 주류 정보와 판매처를 한곳에서 찾아볼 수 있는 웹 플랫폼',
    period: '2024.03 - 2024.06',
    team: '4명',
    features: [
      '카테고리 탐색 및 검색',
      '상세 정보와 판매처 지도',
      '스와이프 선호도 평가 기반 랭킹',
    ],
    roles: [
      'HTML, CSS, JavaScript 기반 웹 UI 구현',
      'Django URL 라우팅 및 View 로직 구현',
      'Django Template을 활용한 서버 사이드 렌더링 및 동적 페이지 구현',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django'],
    github: 'https://github.com/chanho99/alcohol-info-platform',
    preview: screenshot('alcohol-info-platform'),
  },
  {
    title: "DDANO's Portfolio",
    description: '프로젝트와 기술 스택을 한눈에 파악할 수 있도록 구현한 개인 포트폴리오 사이트',
    period: '2026.12 - 현재',
    team: '1명',
    features: [
      '라이트/다크 모드 전환',
      '스크롤 애니메이션과 현재 섹션 표시',
      '프로젝트 메인 화면 미리보기 창',
    ],
    roles: [
      'React와 TypeScript 기반 UI 설계 및 구현',
      '반응형 레이아웃과 인터랙션 구현',
      'GitHub Actions를 활용한 자동 배포 구성',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
    github: 'https://github.com/chanho99/chanho99.github.io',
    preview: '/og-image.png',
  },
]
