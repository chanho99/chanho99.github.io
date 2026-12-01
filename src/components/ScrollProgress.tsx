import { useCallback, useRef } from 'react'
import { useScroll } from '../hooks/useScroll'

/** 내비게이션 바 바로 아래에 읽은 만큼 차오르는 가로 막대 */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  const update = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const progress = max > 0 ? window.scrollY / max : 0
    ref.current?.style.setProperty('transform', `scaleX(${Math.min(1, progress)})`)
  }, [])

  useScroll(update)

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}
