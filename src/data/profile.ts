export const profile = {
  name: 'Chanho',
  role: 'Web Developer',
  tagline: ['기술은 빠르게,', '서비스는 안정적으로'],
  intro: [
    '변화에 빠르게 적응하며 새로운 기술을 꾸준히 익히고,',
    '사용자에게 안정적이고 편리한 서비스를 제공하는 것을 목표로 합니다.',
  ],
}

export type AboutItem = {
  icon: 'user' | 'calendar' | 'location' | 'school' | 'mail' | 'github'
  label: string
  value: string
  href?: string
}

export const aboutMe: AboutItem[] = [
  { icon: 'user', label: '이름', value: '박찬호' },
  { icon: 'calendar', label: '생년월일', value: '1999.05.26' },
  { icon: 'location', label: '위치', value: '충청북도 청주시' },
  { icon: 'school', label: '학력', value: '충북대학교 (소프트웨어학과)' },
  { icon: 'mail', label: '이메일', value: 'chanho052622@gmail.com', href: 'mailto:chanho052622@gmail.com' },
  { icon: 'github', label: 'GitHub', value: 'github.com/chanho99', href: 'https://github.com/chanho99' },
]
