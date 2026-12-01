import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = { children: ReactNode; className?: string; delay?: number }

/** 스크롤해서 화면에 들어오면 부드럽게 나타납니다. */
export default function Reveal({ children, className = '', delay = 0 }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
