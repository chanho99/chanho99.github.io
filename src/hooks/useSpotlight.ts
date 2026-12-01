import { useEffect } from 'react'

/** 마우스 위치를 타일·카드에 CSS 변수(--mx, --my)로 전달해 스포트라이트 효과를 만듭니다. */
export function useSpotlight(selector = '.tile, .card') {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return
      const el = e.target.closest<HTMLElement>(selector)
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [selector])
}
