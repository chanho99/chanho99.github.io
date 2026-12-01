import {
  siCss,
  siDjango,
  siElectron,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons'

import vscodeLogo from '../assets/vscode.png'

// Simple Icons에 없는 로고는 이미지 파일로 넣습니다.
const imageLogos: Record<string, string> = {
  'VS Code': vscodeLogo,
}

// 기술 이름 → Simple Icons 공식 로고
const logos: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Python: siPython,
  HTML: siHtml5,
  CSS: siCss,
  'Tailwind CSS': siTailwindcss,
  React: siReact,
  Electron: siElectron,
  Django: siDjango,
  Flask: siFlask,
  Git: siGit,
  GitHub: siGithub,
  Vite: siVite,
}

/** 브랜드 색이 너무 어두우면 다크 모드에서 안 보이므로 글자색을 따르게 합니다. */
function isTooDark(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2
}

export default function TechLogo({ name }: { name: string }) {
  const image = imageLogos[name]
  if (image) return <img className="tech-logo" src={image} alt="" />

  const icon = logos[name]
  if (!icon) return null
  return (
    <svg
      className="tech-logo"
      viewBox="0 0 24 24"
      fill={isTooDark(icon.hex) ? 'currentColor' : `#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  )
}
